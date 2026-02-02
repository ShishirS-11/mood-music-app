/* =========================
   MoodTune – Fixed app.js
   Only critical bug fixes
   Spotify replaced with Last.fm
========================= */

/* ---------- STATE ---------- */
const appState = {
    detectedEmotion: null,
    emotionConfidence: 0,
    answers: [],
    currentQuestion: 0,
    recommendations: [],
    currentTrackIndex: 0,
    isPlaying: false,
    isMuted: false
};

/* ---------- GLOBAL FLAGS ---------- */
let detecting = true;
let playerInitialized = false;

/* ---------- DOM ---------- */
let video, canvas, ctx;
let emotionOverlay, emotionResult;
let currentScreen = 'welcome-screen';

/* ---------- PLAYER ELEMENTS ---------- */
let audioPlayer, playerImage, playerTrackName, playerArtistName;
let timeCurrent, timeTotal, progressBarFill, progressHandle, progressTrack;
let playPauseBtn, playIcon, pauseIcon;
let volumeSlider, volumeBtn, volumeIcon, muteIcon;

/* ---------- FACE API ---------- */
let modelsLoaded = false;

async function loadModels() {
    const MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model/';
    await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
    await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
    modelsLoaded = true;
}

/* ---------- INIT ---------- */
document.addEventListener('DOMContentLoaded', async () => {
    await loadModels();
    setupEventListeners();
});

/* ---------- EVENTS ---------- */
function setupEventListeners() {
    document.getElementById('start-btn').onclick = startCamera;
    document.getElementById('capture-btn').onclick = captureEmotion;
    document.getElementById('retake-btn').onclick = resetCamera;
    document.getElementById('next-btn').onclick = nextQuestion;
    document.getElementById('prev-btn').onclick = previousQuestion;
    document.getElementById('restart-btn').onclick = restart;
    document.getElementById('spotify-btn').onclick = openLastFM;
}

/* ---------- SCREEN SWITCH ---------- */
function switchScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    currentScreen = id;
}

/* ---------- CAMERA ---------- */
async function startCamera() {
    detecting = true;
    switchScreen('camera-screen');

    video = document.getElementById('video');
    canvas = document.getElementById('canvas');
    ctx = canvas.getContext('2d');
    emotionOverlay = document.getElementById('emotion-overlay');
    emotionResult = document.getElementById('emotion-result');

    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;

    video.onloadedmetadata = () => {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        detectEmotions();
    };
}

async function detectEmotions() {
    if (!modelsLoaded || !detecting) return;

    const detections = await faceapi
        .detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (detections.length) {
        const exp = detections[0].expressions;
        const dominant = Object.keys(exp).reduce((a, b) => exp[a] > exp[b] ? a : b);

        const map = {
            happy: 'happy',
            sad: 'sad',
            angry: 'angry',
            surprised: 'surprised',
            neutral: 'neutral',
            disgusted: 'angry',
            fearful: 'neutral'
        };

        appState.detectedEmotion = map[dominant] || 'neutral';
        appState.emotionConfidence = exp[dominant];

        emotionOverlay.innerHTML = `
            <strong>${dominant}</strong><br>
            ${(exp[dominant] * 100).toFixed(1)}%
        `;
        emotionOverlay.classList.add('active');
    }

    requestAnimationFrame(detectEmotions);
}

function captureEmotion() {
    if (!appState.detectedEmotion) return alert('Face not detected');

    detecting = false;
    video.srcObject.getTracks().forEach(t => t.stop());

    emotionResult.innerHTML = `
        <div class="detected-emotion">
            ${appState.detectedEmotion.toUpperCase()}
        </div>
    `;

    setTimeout(loadQuestions, 1200);
}

function resetCamera() {
    detecting = true;
    appState.detectedEmotion = null;
    emotionResult.innerHTML = '';
    startCamera();
}

/* ---------- QUESTIONS ---------- */
/* (UNCHANGED – uses your existing questions object) */

function loadQuestions() {
    switchScreen('questions-screen');
    appState.currentQuestion = 0;
    appState.answers = [];
    showQuestion();
    updateQuestionProgress();
}

function showQuestion() {
    const emotion = appState.detectedEmotion || 'neutral';
    const q = questions[emotion][appState.currentQuestion];

    const container = document.getElementById('question-container');
    container.innerHTML = `
        <h3>${q.question}</h3>
        ${q.options.map(o => `
            <div class="option" data-val="${o.value}">
                <span class="option-label">${o.label}</span>
                <span class="option-description">${o.description}</span>
            </div>
        `).join('')}
    `;

    container.querySelectorAll('.option').forEach(opt => {
        opt.onclick = () => {
            container.querySelectorAll('.option').forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
            appState.answers[appState.currentQuestion] = opt.dataset.val;
        };
    });
}

function nextQuestion() {
    if (!appState.answers[appState.currentQuestion]) return alert('Select an option');

    const emotion = appState.detectedEmotion || 'neutral';
    if (appState.currentQuestion < questions[emotion].length - 1) {
        appState.currentQuestion++;
        showQuestion();
        updateQuestionProgress();
    } else {
        generateRecommendations();
    }
}

function previousQuestion() {
    if (appState.currentQuestion === 0) return;
    appState.currentQuestion--;
    showQuestion();
    updateQuestionProgress();
}

function updateQuestionProgress() {
    const emotion = appState.detectedEmotion || 'neutral';
    const percent = ((appState.currentQuestion + 1) / questions[emotion].length) * 100;
    document.getElementById('progress-fill').style.width = percent + '%';
}

/* ---------- RECOMMENDATIONS ---------- */
/* (Uses your existing musicDatabase exactly as-is) */

async function generateRecommendations() {
    switchScreen('loading-screen');
    await new Promise(r => setTimeout(r, 2500));

    const emotion = appState.detectedEmotion || 'neutral';
    const lang = appState.answers[0];
    const vibe = appState.answers[1];

    let playlist = [];

    if (lang === 'mixed') {
        playlist = musicDatabase[emotion].mixed || [];
    } else if (musicDatabase[emotion]?.[lang]) {
        const block = musicDatabase[emotion][lang];
        playlist = Array.isArray(block) ? block : block[vibe] || [];
    }

    if (!playlist.length) playlist = musicDatabase.happy.english.energetic;

    appState.recommendations = playlist;
    displayResults();
}

/* ---------- PLAYER ---------- */
function initPlayer() {
    if (playerInitialized) return;
    playerInitialized = true;

    audioPlayer = document.getElementById('audio-player');
    playerImage = document.getElementById('player-image');
    playerTrackName = document.getElementById('player-track-name');
    playerArtistName = document.getElementById('player-artist-name');
    timeCurrent = document.getElementById('time-current');
    timeTotal = document.getElementById('time-total');
    progressBarFill = document.getElementById('progress-bar-fill');
    progressHandle = document.getElementById('progress-handle');
    progressTrack = document.getElementById('progress-track');
    playPauseBtn = document.getElementById('play-pause-btn');
    playIcon = document.getElementById('play-icon');
    pauseIcon = document.getElementById('pause-icon');
    volumeSlider = document.getElementById('volume-slider');
    volumeBtn = document.getElementById('volume-btn');
    volumeIcon = document.getElementById('volume-icon');
    muteIcon = document.getElementById('mute-icon');

    playPauseBtn.onclick = togglePlay;
    progressTrack.onclick = seek;
    volumeBtn.onclick = toggleMute;
    volumeSlider.oninput = e => audioPlayer.volume = e.target.value / 100;

    audioPlayer.ontimeupdate = updateAudioProgress;
    audioPlayer.onended = nextTrack;
}

function playTrack(i) {
    if (i === appState.currentTrackIndex && appState.isPlaying) return;

    appState.currentTrackIndex = i;
    const t = appState.recommendations[i];
    audioPlayer.src = t.preview;
    playerImage.src = t.image;
    playerTrackName.textContent = t.name;
    playerArtistName.textContent = t.artist;

    audioPlayer.play();
    appState.isPlaying = true;
    updatePlayUI();
    updateTrackCards();
}

function togglePlay() {
    if (appState.isPlaying) audioPlayer.pause();
    else audioPlayer.play();
    appState.isPlaying = !appState.isPlaying;
    updatePlayUI();
}

function updatePlayUI() {
    playIcon.style.display = appState.isPlaying ? 'none' : 'block';
    pauseIcon.style.display = appState.isPlaying ? 'block' : 'none';
}

function updateAudioProgress() {
    if (!audioPlayer.duration) return;
    const p = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    progressBarFill.style.width = p + '%';
    progressHandle.style.left = p + '%';
    timeCurrent.textContent = formatTime(audioPlayer.currentTime);
}

function seek(e) {
    const r = progressTrack.getBoundingClientRect();
    audioPlayer.currentTime = ((e.clientX - r.left) / r.width) * audioPlayer.duration;
}

function nextTrack() {
    playTrack((appState.currentTrackIndex + 1) % appState.recommendations.length);
}

function toggleMute() {
    appState.isMuted = !appState.isMuted;
    audioPlayer.volume = appState.isMuted ? 0 : volumeSlider.value / 100;
    volumeIcon.style.display = appState.isMuted ? 'none' : 'block';
    muteIcon.style.display = appState.isMuted ? 'block' : 'none';
}

function formatTime(s) {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
}

/* ---------- RESULTS ---------- */
function displayResults() {
    switchScreen('results-screen');
    initPlayer();

    document.getElementById('playlist-container').innerHTML =
        appState.recommendations.map((t, i) => `
            <div class="track-card" onclick="playTrack(${i})">
                <img src="${t.image}" class="track-image">
                <div>
                    <div class="track-name">${t.name}</div>
                    <div class="track-artist">${t.artist}</div>
                </div>
            </div>
        `).join('');

    setTimeout(() => playTrack(0), 500);
}

/* ---------- LAST.FM ---------- */
function openLastFM() {
    const mood = appState.detectedEmotion || 'mood';
    window.open(`https://www.last.fm/search?q=${encodeURIComponent(mood + ' music')}`, '_blank');
}

/* ---------- RESET ---------- */
function restart() {
    if (audioPlayer) audioPlayer.pause();
    playerInitialized = false;
    appState.detectedEmotion = null;
    switchScreen('welcome-screen');
}
