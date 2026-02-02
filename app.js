// State Management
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

// Music Player Elements
let audioPlayer;
let playerImage;
let playerTrackName;
let playerArtistName;
let timeCurrent;
let timeTotal;
let progressBarFill;
let progressHandle;
let progressTrack;
let playPauseBtn;
let playIcon;
let pauseIcon;
let volumeSlider;
let volumeBtn;
let volumeIcon;
let muteIcon;

// Questions based on detected emotion
const questions = {
    happy: [
        {
            question: "What language do you prefer?",
            options: [
                { label: "English", description: "International hits", value: "english" },
                { label: "Hindi", description: "Bollywood & Indie Hindi", value: "hindi" },
                { label: "Kannada", description: "Sandalwood favorites", value: "kannada" },
                { label: "Tamil", description: "Kollywood classics", value: "tamil" },
                { label: "Telugu", description: "Tollywood tracks", value: "telugu" },
                { label: "Mixed", description: "Best of all languages", value: "mixed" }
            ]
        },
        {
            question: "What kind of happy are you feeling?",
            options: [
                { label: "Energetic & Excited", description: "Ready to dance and celebrate!", value: "energetic" },
                { label: "Calm & Content", description: "Peacefully joyful", value: "calm" },
                { label: "Nostalgic & Warm", description: "Happy memories flooding back", value: "nostalgic" }
            ]
        },
        {
            question: "What's your current activity?",
            options: [
                { label: "Working Out", description: "Pumping up the energy", value: "workout" },
                { label: "Relaxing", description: "Chilling and unwinding", value: "relax" },
                { label: "Socializing", description: "Hanging with friends", value: "social" },
                { label: "Creating", description: "Making something awesome", value: "creative" }
            ]
        }
    ],
    sad: [
        {
            question: "What language do you prefer?",
            options: [
                { label: "English", description: "International ballads", value: "english" },
                { label: "Hindi", description: "Emotional Hindi songs", value: "hindi" },
                { label: "Kannada", description: "Kannada melodies", value: "kannada" },
                { label: "Tamil", description: "Tamil emotional tracks", value: "tamil" },
                { label: "Telugu", description: "Telugu sad songs", value: "telugu" },
                { label: "Mixed", description: "All languages", value: "mixed" }
            ]
        },
        {
            question: "What kind of comfort do you need?",
            options: [
                { label: "I want to feel understood", description: "Songs that get my pain", value: "understood" },
                { label: "Help me feel better", description: "Uplifting me gently", value: "uplifting" },
                { label: "Let me embrace it", description: "It's okay to be sad", value: "embrace" }
            ]
        },
        {
            question: "What are you doing right now?",
            options: [
                { label: "Lying in bed", description: "Just need to rest", value: "rest" },
                { label: "Looking out the window", description: "Lost in thought", value: "contemplating" },
                { label: "Journaling", description: "Processing my feelings", value: "journaling" },
                { label: "Taking a walk", description: "Moving through it", value: "walking" }
            ]
        }
    ],
    neutral: [
        {
            question: "What language do you prefer?",
            options: [
                { label: "English", description: "Global favorites", value: "english" },
                { label: "Hindi", description: "Hindi hits", value: "hindi" },
                { label: "Kannada", description: "Kannada popular", value: "kannada" },
                { label: "Tamil", description: "Tamil chartbusters", value: "tamil" },
                { label: "Telugu", description: "Telugu trending", value: "telugu" },
                { label: "Mixed", description: "Variety pack", value: "mixed" }
            ]
        },
        {
            question: "What are you in the mood for?",
            options: [
                { label: "Something upbeat", description: "Lift my spirits", value: "upbeat" },
                { label: "Keep it chill", description: "Maintain the calm", value: "chill" },
                { label: "Focus mode", description: "Help me concentrate", value: "focus" },
                { label: "Surprise me", description: "Something different", value: "surprise" }
            ]
        },
        {
            question: "What's your setting?",
            options: [
                { label: "At home", description: "Comfortable space", value: "home" },
                { label: "Commuting", description: "On the move", value: "commute" },
                { label: "At work/study", description: "Need productivity", value: "work" },
                { label: "Outdoors", description: "Enjoying nature", value: "outdoors" }
            ]
        }
    ],
    angry: [
        {
            question: "What language do you prefer?",
            options: [
                { label: "English", description: "Rock & Metal", value: "english" },
                { label: "Hindi", description: "Intense Hindi tracks", value: "hindi" },
                { label: "Kannada", description: "Powerful Kannada", value: "kannada" },
                { label: "Tamil", description: "High energy Tamil", value: "tamil" },
                { label: "Telugu", description: "Intense Telugu beats", value: "telugu" },
                { label: "Mixed", description: "All languages", value: "mixed" }
            ]
        },
        {
            question: "How do you want to channel this energy?",
            options: [
                { label: "Let it out", description: "Aggressive, powerful music", value: "aggressive" },
                { label: "Cool down", description: "Help me calm down", value: "calm" },
                { label: "Empower me", description: "Turn anger into strength", value: "empower" }
            ]
        },
        {
            question: "What will help you most?",
            options: [
                { label: "Workout", description: "Physical release", value: "workout" },
                { label: "Venting", description: "Music that screams for me", value: "vent" },
                { label: "Distraction", description: "Take my mind off it", value: "distract" }
            ]
        }
    ],
    surprised: [
        {
            question: "What language do you prefer?",
            options: [
                { label: "English", description: "Unexpected hits", value: "english" },
                { label: "Hindi", description: "Surprising Hindi", value: "hindi" },
                { label: "Kannada", description: "Unique Kannada", value: "kannada" },
                { label: "Tamil", description: "Fresh Tamil", value: "tamil" },
                { label: "Telugu", description: "New Telugu", value: "telugu" },
                { label: "Mixed", description: "Surprise me more!", value: "mixed" }
            ]
        },
        {
            question: "Is this a good surprise?",
            options: [
                { label: "Yes! I'm thrilled", description: "Celebrate with me", value: "positive" },
                { label: "It's unexpected", description: "Help me process", value: "processing" },
                { label: "I'm shocked", description: "Need calming down", value: "shocked" }
            ]
        },
        {
            question: "What energy level?",
            options: [
                { label: "High energy", description: "Pump it up!", value: "high" },
                { label: "Moderate", description: "Balanced vibes", value: "moderate" },
                { label: "Mellow", description: "Ease into it", value: "mellow" }
            ]
        }
    ]
};

// Multi-language Music Recommendations Database
// Structure: emotion -> language -> vibe -> tracks
const musicDatabase = {
    happy: {
        english: {
            energetic: [
                { name: "Levitating", artist: "Dua Lipa", image: "https://i.scdn.co/image/ab67616d0000b273be841ba4bc24340152e3a79a", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "3:23" },
                { name: "Blinding Lights", artist: "The Weeknd", image: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "3:20" },
                { name: "Don't Start Now", artist: "Dua Lipa", image: "https://i.scdn.co/image/ab67616d0000b273be841ba4bc24340152e3a79a", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "3:03" },
                { name: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", image: "https://i.scdn.co/image/ab67616d0000b273e419ccba0baa8bd3f3d7abf2", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", duration: "4:30" },
                { name: "good 4 u", artist: "Olivia Rodrigo", image: "https://i.scdn.co/image/ab67616d0000b273a91c10fe9472d9bd89802e5a", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", duration: "2:58" }
            ],
            calm: [
                { name: "Here Comes The Sun", artist: "The Beatles", image: "https://i.scdn.co/image/ab67616d0000b273dc30583ba717007b00cceb25", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", duration: "3:05" },
                { name: "Three Little Birds", artist: "Bob Marley", image: "https://i.scdn.co/image/ab67616d0000b2735f95bcd5d59ceeb130c72271", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "3:00" },
                { name: "Island In The Sun", artist: "Weezer", image: "https://i.scdn.co/image/ab67616d0000b2739b1b1f6a88cfdc838fd8edc0", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "3:20" }
            ]
        },
        hindi: {
            energetic: [
                { name: "Balam Pichkari", artist: "Ranbir Kapoor, Deepika Padukone", image: "https://i.scdn.co/image/ab67616d0000b273f0e4d984afbdc29d55a60a5e", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "4:32" },
                { name: "Ghungroo", artist: "Arijit Singh, Shilpa Rao", image: "https://i.scdn.co/image/ab67616d0000b273ba7fe7dd76c29c8b307f8c66", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "5:02" },
                { name: "Bachna Ae Haseeno", artist: "Kishore Kumar", image: "https://i.scdn.co/image/ab67616d0000b27390d0f6956d69bb9b6fce9539", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:15" },
                { name: "Kala Chashma", artist: "Amar Arshi, Badshah", image: "https://i.scdn.co/image/ab67616d0000b273f3bc5e61633c89b4697e94d1", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", duration: "3:58" },
                { name: "Badtameez Dil", artist: "Benny Dayal", image: "https://i.scdn.co/image/ab67616d0000b273bb0a6181f27c5add4e0b4aeb", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", duration: "4:48" }
            ],
            calm: [
                { name: "Tum Hi Ho", artist: "Arijit Singh", image: "https://i.scdn.co/image/ab67616d0000b27345c0e75e9c21570cd005c760", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", duration: "4:22" },
                { name: "Kesariya", artist: "Arijit Singh", image: "https://i.scdn.co/image/ab67616d0000b273db0f2c206c7ead793d92b93d", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "4:28" },
                { name: "Phir Bhi Tumko Chaahunga", artist: "Arijit Singh", image: "https://i.scdn.co/image/ab67616d0000b2733c7b0e4c7b0b5b0f3c0e0e0e", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "5:05" }
            ]
        },
        kannada: {
            energetic: [
                { name: "Chanda Chanda", artist: "Sonu Nigam", image: "https://i.scdn.co/image/ab67616d0000b273c0e0e0e0c0e0e0e0c0e0e0e0", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "4:20" },
                { name: "Yeno Aagide", artist: "Armaan Malik", image: "https://i.scdn.co/image/ab67616d0000b273d0d0d0d0d0d0d0d0d0d0d0d0", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "3:45" },
                { name: "Neene Neene", artist: "Puneeth Rajkumar", image: "https://i.scdn.co/image/ab67616d0000b273e0e0e0e0e0e0e0e0e0e0e0e0", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:10" },
                { name: "Titanic", artist: "Vijay Prakash", image: "https://i.scdn.co/image/ab67616d0000b273f0f0f0f0f0f0f0f0f0f0f0f0", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", duration: "3:55" },
                { name: "Dheera Dheera", artist: "Haricharan", image: "https://i.scdn.co/image/ab67616d0000b273a0a0a0a0a0a0a0a0a0a0a0a0", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", duration: "4:25" }
            ],
            calm: [
                { name: "Usire Usire", artist: "Sonu Nigam", image: "https://i.scdn.co/image/ab67616d0000b273b0b0b0b0b0b0b0b0b0b0b0b0", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", duration: "4:15" },
                { name: "Ee Sundara", artist: "K. S. Chithra", image: "https://i.scdn.co/image/ab67616d0000b273c1c1c1c1c1c1c1c1c1c1c1c1", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "3:50" },
                { name: "Yare Koogadali", artist: "S. P. Balasubrahmanyam", image: "https://i.scdn.co/image/ab67616d0000b273d1d1d1d1d1d1d1d1d1d1d1d1", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:05" }
            ]
        },
        tamil: {
            energetic: [
                { name: "Vaathi Coming", artist: "Anirudh Ravichander", image: "https://i.scdn.co/image/ab67616d0000b273e1e1e1e1e1e1e1e1e1e1e1e1", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "3:42" },
                { name: "Arabic Kuthu", artist: "Anirudh Ravichander, Jonita Gandhi", image: "https://i.scdn.co/image/ab67616d0000b273f1f1f1f1f1f1f1f1f1f1f1f1", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:18" },
                { name: "Rowdy Baby", artist: "Dhanush, Dhee", image: "https://i.scdn.co/image/ab67616d0000b273a1a1a1a1a1a1a1a1a1a1a1a1", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "5:05" },
                { name: "Aalaporaan Thamizhan", artist: "Kailash Kher", image: "https://i.scdn.co/image/ab67616d0000b273b1b1b1b1b1b1b1b1b1b1b1b1", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", duration: "4:32" },
                { name: "Kaavaalaa", artist: "Shilpa Rao, Anirudh", image: "https://i.scdn.co/image/ab67616d0000b273c2c2c2c2c2c2c2c2c2c2c2c2", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", duration: "3:58" }
            ],
            calm: [
                { name: "Kannalane", artist: "Yuvan Shankar Raja", image: "https://i.scdn.co/image/ab67616d0000b273d2d2d2d2d2d2d2d2d2d2d2d2", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", duration: "4:45" },
                { name: "Munbe Vaa", artist: "Naresh Iyer, Shreya Ghoshal", image: "https://i.scdn.co/image/ab67616d0000b273e2e2e2e2e2e2e2e2e2e2e2e2", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "5:12" },
                { name: "Nenjukkul Peidhidum", artist: "Harris Jayaraj", image: "https://i.scdn.co/image/ab67616d0000b273f2f2f2f2f2f2f2f2f2f2f2f2", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:28" }
            ]
        },
        telugu: {
            energetic: [
                { name: "Butta Bomma", artist: "Armaan Malik", image: "https://i.scdn.co/image/ab67616d0000b273a2a2a2a2a2a2a2a2a2a2a2a2", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "4:15" },
                { name: "Saami Saami", artist: "Mounika Yadav, Sid Sriram", image: "https://i.scdn.co/image/ab67616d0000b273b2b2b2b2b2b2b2b2b2b2b2b2", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "3:48" },
                { name: "Oo Antava", artist: "Indravathi Chauhan", image: "https://i.scdn.co/image/ab67616d0000b273c3c3c3c3c3c3c3c3c3c3c3c3", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:22" },
                { name: "Ramuloo Ramulaa", artist: "Anurag Kulkarni", image: "https://i.scdn.co/image/ab67616d0000b273d3d3d3d3d3d3d3d3d3d3d3d3", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", duration: "3:55" },
                { name: "Srivalli", artist: "Javed Ali", image: "https://i.scdn.co/image/ab67616d0000b273e3e3e3e3e3e3e3e3e3e3e3e3", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", duration: "4:08" }
            ],
            calm: [
                { name: "Priyathama", artist: "Sid Sriram", image: "https://i.scdn.co/image/ab67616d0000b273f3f3f3f3f3f3f3f3f3f3f3f3", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", duration: "5:02" },
                { name: "Undiporaadhey", artist: "Sid Sriram", image: "https://i.scdn.co/image/ab67616d0000b273a3a3a3a3a3a3a3a3a3a3a3a3", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "4:35" },
                { name: "Samajavaragamana", artist: "Sid Sriram", image: "https://i.scdn.co/image/ab67616d0000b273b3b3b3b3b3b3b3b3b3b3b3b3", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:18" }
            ]
        },
        mixed: [
            { name: "Levitating", artist: "Dua Lipa", image: "https://i.scdn.co/image/ab67616d0000b273be841ba4bc24340152e3a79a", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "3:23" },
            { name: "Balam Pichkari", artist: "Ranbir Kapoor", image: "https://i.scdn.co/image/ab67616d0000b273f0e4d984afbdc29d55a60a5e", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:32" },
            { name: "Vaathi Coming", artist: "Anirudh", image: "https://i.scdn.co/image/ab67616d0000b273e1e1e1e1e1e1e1e1e1e1e1e1", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "3:42" },
            { name: "Chanda Chanda", artist: "Sonu Nigam", image: "https://i.scdn.co/image/ab67616d0000b273c0e0e0e0c0e0e0e0c0e0e0e0", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", duration: "4:20" },
            { name: "Butta Bomma", artist: "Armaan Malik", image: "https://i.scdn.co/image/ab67616d0000b273a2a2a2a2a2a2a2a2a2a2a2a2", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", duration: "4:15" }
        ]
    },
    sad: {
        english: [
            { name: "Someone Like You", artist: "Adele", image: "https://i.scdn.co/image/ab67616d0000b2732118bf9b198f2a50c81367a9", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "4:45" },
            { name: "The Night We Met", artist: "Lord Huron", image: "https://i.scdn.co/image/ab67616d0000b273e4c0656eab5f7896d1a1cbce", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "3:28" },
            { name: "Skinny Love", artist: "Bon Iver", image: "https://i.scdn.co/image/ab67616d0000b2737110eb47c272fad067a481a3", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "3:58" }
        ],
        hindi: [
            { name: "Channa Mereya", artist: "Arijit Singh", image: "https://i.scdn.co/image/ab67616d0000b273c4c4c4c4c4c4c4c4c4c4c4c4", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "4:49" },
            { name: "Ae Dil Hai Mushkil", artist: "Arijit Singh", image: "https://i.scdn.co/image/ab67616d0000b273d4d4d4d4d4d4d4d4d4d4d4d4", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:29" },
            { name: "Tera Ban Jaunga", artist: "Akhil Sachdeva, Tulsi Kumar", image: "https://i.scdn.co/image/ab67616d0000b273e4e4e4e4e4e4e4e4e4e4e4e4", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "3:56" }
        ],
        kannada: [
            { name: "Usire Usire", artist: "Sonu Nigam", image: "https://i.scdn.co/image/ab67616d0000b273b0b0b0b0b0b0b0b0b0b0b0b0", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "4:15" },
            { name: "Anisuthide", artist: "Sonu Nigam", image: "https://i.scdn.co/image/ab67616d0000b273f4f4f4f4f4f4f4f4f4f4f4f4", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:32" },
            { name: "Neene Neene", artist: "Puneeth Rajkumar", image: "https://i.scdn.co/image/ab67616d0000b273a4a4a4a4a4a4a4a4a4a4a4a4", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:18" }
        ],
        tamil: [
            { name: "Kannalane", artist: "Yuvan Shankar Raja", image: "https://i.scdn.co/image/ab67616d0000b273d2d2d2d2d2d2d2d2d2d2d2d2", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "4:45" },
            { name: "Munbe Vaa", artist: "Naresh Iyer, Shreya Ghoshal", image: "https://i.scdn.co/image/ab67616d0000b273e2e2e2e2e2e2e2e2e2e2e2e2", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "5:12" },
            { name: "Ennodu Nee Irundhaal", artist: "Sid Sriram", image: "https://i.scdn.co/image/ab67616d0000b273b4b4b4b4b4b4b4b4b4b4b4b4", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:28" }
        ],
        telugu: [
            { name: "Priyathama", artist: "Sid Sriram", image: "https://i.scdn.co/image/ab67616d0000b273f3f3f3f3f3f3f3f3f3f3f3f3", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "5:02" },
            { name: "Undiporaadhey", artist: "Sid Sriram", image: "https://i.scdn.co/image/ab67616d0000b273a3a3a3a3a3a3a3a3a3a3a3a3", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:35" },
            { name: "Samajavaragamana", artist: "Sid Sriram", image: "https://i.scdn.co/image/ab67616d0000b273b3b3b3b3b3b3b3b3b3b3b3b3", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:18" }
        ],
        mixed: [
            { name: "Someone Like You", artist: "Adele", image: "https://i.scdn.co/image/ab67616d0000b2732118bf9b198f2a50c81367a9", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "4:45" },
            { name: "Channa Mereya", artist: "Arijit Singh", image: "https://i.scdn.co/image/ab67616d0000b273c4c4c4c4c4c4c4c4c4c4c4c4", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:49" },
            { name: "Kannalane", artist: "Yuvan Shankar Raja", image: "https://i.scdn.co/image/ab67616d0000b273d2d2d2d2d2d2d2d2d2d2d2d2", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:45" },
            { name: "Priyathama", artist: "Sid Sriram", image: "https://i.scdn.co/image/ab67616d0000b273f3f3f3f3f3f3f3f3f3f3f3f3", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", duration: "5:02" },
            { name: "Usire Usire", artist: "Sonu Nigam", image: "https://i.scdn.co/image/ab67616d0000b273b0b0b0b0b0b0b0b0b0b0b0b0", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", duration: "4:15" }
        ]
    },
    neutral: {
        english: [
            { name: "Lose Yourself", artist: "Eminem", image: "https://i.scdn.co/image/ab67616d0000b273726d48d93d02e1271774f023", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "5:26" },
            { name: "Counting Stars", artist: "OneRepublic", image: "https://i.scdn.co/image/ab67616d0000b273cbd0f45e0840c3d1a2f88c2d", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:17" },
            { name: "Radioactive", artist: "Imagine Dragons", image: "https://i.scdn.co/image/ab67616d0000b27334de228c2365e1e2678aa5bc", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "3:07" }
        ],
        hindi: [
            { name: "Zindagi Kuch Toh Bata", artist: "Salim Merchant", image: "https://i.scdn.co/image/ab67616d0000b273c5c5c5c5c5c5c5c5c5c5c5c5", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "4:15" },
            { name: "Khairiyat", artist: "Arijit Singh", image: "https://i.scdn.co/image/ab67616d0000b273d5d5d5d5d5d5d5d5d5d5d5d5", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:40" },
            { name: "Mere Naam Tu", artist: "Abhay Jodhpurkar", image: "https://i.scdn.co/image/ab67616d0000b273e5e5e5e5e5e5e5e5e5e5e5e5", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:28" }
        ],
        kannada: [
            { name: "Belageddu", artist: "Armaan Malik", image: "https://i.scdn.co/image/ab67616d0000b273f5f5f5f5f5f5f5f5f5f5f5f5", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "3:55" },
            { name: "Gelathi", artist: "Raghu Dixit", image: "https://i.scdn.co/image/ab67616d0000b273a5a5a5a5a5a5a5a5a5a5a5a5", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:12" },
            { name: "Onde Ondu Sari", artist: "K. S. Chithra", image: "https://i.scdn.co/image/ab67616d0000b273b5b5b5b5b5b5b5b5b5b5b5b5", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:35" }
        ],
        tamil: [
            { name: "Thalli Pogathey", artist: "A.R. Rahman, Sid Sriram", image: "https://i.scdn.co/image/ab67616d0000b273c5c5c5c5c5c5c5c5c5c5c5c5", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "4:45" },
            { name: "Idhazhin Oram", artist: "Karthik", image: "https://i.scdn.co/image/ab67616d0000b273d5d5d5d5d5d5d5d5d5d5d5d5", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:28" },
            { name: "Venmathi Venmathiye", artist: "Hariharan", image: "https://i.scdn.co/image/ab67616d0000b273e5e5e5e5e5e5e5e5e5e5e5e5", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:15" }
        ],
        telugu: [
            { name: "Choosi Choodangaane", artist: "Sid Sriram", image: "https://i.scdn.co/image/ab67616d0000b273f5f5f5f5f5f5f5f5f5f5f5f5", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "4:22" },
            { name: "Oohalu Gusagusalade", artist: "Kalyani Malik", image: "https://i.scdn.co/image/ab67616d0000b273a5a5a5a5a5a5a5a5a5a5a5a5", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "3:58" },
            { name: "Nee Jathaga", artist: "Shreya Ghoshal", image: "https://i.scdn.co/image/ab67616d0000b273b5b5b5b5b5b5b5b5b5b5b5b5", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:12" }
        ],
        mixed: [
            { name: "Lose Yourself", artist: "Eminem", image: "https://i.scdn.co/image/ab67616d0000b273726d48d93d02e1271774f023", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "5:26" },
            { name: "Zindagi Kuch Toh Bata", artist: "Salim Merchant", image: "https://i.scdn.co/image/ab67616d0000b273c5c5c5c5c5c5c5c5c5c5c5c5", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:15" },
            { name: "Thalli Pogathey", artist: "A.R. Rahman", image: "https://i.scdn.co/image/ab67616d0000b273c5c5c5c5c5c5c5c5c5c5c5c5", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:45" },
            { name: "Belageddu", artist: "Armaan Malik", image: "https://i.scdn.co/image/ab67616d0000b273f5f5f5f5f5f5f5f5f5f5f5f5", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", duration: "3:55" },
            { name: "Choosi Choodangaane", artist: "Sid Sriram", image: "https://i.scdn.co/image/ab67616d0000b273f5f5f5f5f5f5f5f5f5f5f5f5", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", duration: "4:22" }
        ]
    },
    angry: {
        english: [
            { name: "In The End", artist: "Linkin Park", image: "https://i.scdn.co/image/ab67616d0000b27397f1f8a3be0152e0e8fb5ae4", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "3:36" },
            { name: "Break Stuff", artist: "Limp Bizkit", image: "https://i.scdn.co/image/ab67616d0000b273ab03c6f5838e8e76e3c7cd3e", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "2:46" },
            { name: "Killing In The Name", artist: "Rage Against The Machine", image: "https://i.scdn.co/image/ab67616d0000b273dc8c55f97b6f0815b3f2e8b3", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "5:14" }
        ],
        hindi: [
            { name: "Apna Time Aayega", artist: "Ranveer Singh", image: "https://i.scdn.co/image/ab67616d0000b273c6c6c6c6c6c6c6c6c6c6c6c6", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "3:58" },
            { name: "Sultan", artist: "Sukhwinder Singh", image: "https://i.scdn.co/image/ab67616d0000b273d6d6d6d6d6d6d6d6d6d6d6d6", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:12" },
            { name: "Malhari", artist: "Vishal Dadlani", image: "https://i.scdn.co/image/ab67616d0000b273e6e6e6e6e6e6e6e6e6e6e6e6", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:35" }
        ],
        kannada: [
            { name: "Badmaash", artist: "Armaan Malik", image: "https://i.scdn.co/image/ab67616d0000b273f6f6f6f6f6f6f6f6f6f6f6f6", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "3:42" },
            { name: "Odeya", artist: "Chethan", image: "https://i.scdn.co/image/ab67616d0000b273a6a6a6a6a6a6a6a6a6a6a6a6", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:15" },
            { name: "Raambo 2", artist: "Arjun Janya", image: "https://i.scdn.co/image/ab67616d0000b273b6b6b6b6b6b6b6b6b6b6b6b6", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "3:58" }
        ],
        tamil: [
            { name: "Aaluma Doluma", artist: "Anirudh Ravichander", image: "https://i.scdn.co/image/ab67616d0000b273c6c6c6c6c6c6c6c6c6c6c6c6", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "4:05" },
            { name: "Master The Blaster", artist: "Anirudh Ravichander", image: "https://i.scdn.co/image/ab67616d0000b273d6d6d6d6d6d6d6d6d6d6d6d6", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "3:48" },
            { name: "Verithanam", artist: "A.R. Rahman", image: "https://i.scdn.co/image/ab67616d0000b273e6e6e6e6e6e6e6e6e6e6e6e6", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:22" }
        ],
        telugu: [
            { name: "Daakko Daakko Meka", artist: "Devi Sri Prasad", image: "https://i.scdn.co/image/ab67616d0000b273f6f6f6f6f6f6f6f6f6f6f6f6", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "4:12" },
            { name: "Dhoom Dhaam", artist: "Devi Sri Prasad", image: "https://i.scdn.co/image/ab67616d0000b273a6a6a6a6a6a6a6a6a6a6a6a6", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "3:55" },
            { name: "Bullettu Bandi", artist: "Thaman S", image: "https://i.scdn.co/image/ab67616d0000b273b6b6b6b6b6b6b6b6b6b6b6b6", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:08" }
        ],
        mixed: [
            { name: "In The End", artist: "Linkin Park", image: "https://i.scdn.co/image/ab67616d0000b27397f1f8a3be0152e0e8fb5ae4", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "3:36" },
            { name: "Apna Time Aayega", artist: "Ranveer Singh", image: "https://i.scdn.co/image/ab67616d0000b273c6c6c6c6c6c6c6c6c6c6c6c6", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "3:58" },
            { name: "Aaluma Doluma", artist: "Anirudh", image: "https://i.scdn.co/image/ab67616d0000b273c6c6c6c6c6c6c6c6c6c6c6c6", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:05" },
            { name: "Badmaash", artist: "Armaan Malik", image: "https://i.scdn.co/image/ab67616d0000b273f6f6f6f6f6f6f6f6f6f6f6f6", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", duration: "3:42" },
            { name: "Daakko Daakko Meka", artist: "Devi Sri Prasad", image: "https://i.scdn.co/image/ab67616d0000b273f6f6f6f6f6f6f6f6f6f6f6f6", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", duration: "4:12" }
        ]
    },
    surprised: {
        english: [
            { name: "Mr. Blue Sky", artist: "Electric Light Orchestra", image: "https://i.scdn.co/image/ab67616d0000b273e9f699f22345b2efc1f05e3a", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "5:03" },
            { name: "September", artist: "Earth, Wind & Fire", image: "https://i.scdn.co/image/ab67616d0000b2738ae4c8d226b96c89de281f02", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "3:35" },
            { name: "Bohemian Rhapsody", artist: "Queen", image: "https://i.scdn.co/image/ab67616d0000b2731c7a5562c8383b38c06d8e37", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "5:55" }
        ],
        hindi: [
            { name: "Matargashti", artist: "Mohit Chauhan", image: "https://i.scdn.co/image/ab67616d0000b273c7c7c7c7c7c7c7c7c7c7c7c7", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "4:12" },
            { name: "Ilahi", artist: "Arijit Singh", image: "https://i.scdn.co/image/ab67616d0000b273d7d7d7d7d7d7d7d7d7d7d7d7", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "5:01" },
            { name: "Zinda", artist: "Siddharth Mahadevan", image: "https://i.scdn.co/image/ab67616d0000b273e7e7e7e7e7e7e7e7e7e7e7e7", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "3:48" }
        ],
        kannada: [
            { name: "Yeno Aagide", artist: "Armaan Malik", image: "https://i.scdn.co/image/ab67616d0000b273d0d0d0d0d0d0d0d0d0d0d0d0", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "3:45" },
            { name: "Hey Dinakara", artist: "Vijay Prakash", image: "https://i.scdn.co/image/ab67616d0000b273f7f7f7f7f7f7f7f7f7f7f7f7", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:18" },
            { name: "Baana Daariyalli", artist: "Armaan Malik", image: "https://i.scdn.co/image/ab67616d0000b273a7a7a7a7a7a7a7a7a7a7a7a7", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:05" }
        ],
        tamil: [
            { name: "Vaa Vaa Penne", artist: "Sid Sriram", image: "https://i.scdn.co/image/ab67616d0000b273c7c7c7c7c7c7c7c7c7c7c7c7", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "4:28" },
            { name: "Enjoy Enjaami", artist: "Dhee, Arivu", image: "https://i.scdn.co/image/ab67616d0000b273d7d7d7d7d7d7d7d7d7d7d7d7", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:42" },
            { name: "Selfie Pulla", artist: "Sunidhi Chauhan", image: "https://i.scdn.co/image/ab67616d0000b273e7e7e7e7e7e7e7e7e7e7e7e7", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "3:55" }
        ],
        telugu: [
            { name: "Inkem Inkem", artist: "Sid Sriram", image: "https://i.scdn.co/image/ab67616d0000b273f7f7f7f7f7f7f7f7f7f7f7f7", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "4:35" },
            { name: "Oohalu Gusagusalade", artist: "Kalyani Malik", image: "https://i.scdn.co/image/ab67616d0000b273a7a7a7a7a7a7a7a7a7a7a7a7", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "3:58" },
            { name: "Yemito Ee Maya", artist: "Haricharan", image: "https://i.scdn.co/image/ab67616d0000b273b7b7b7b7b7b7b7b7b7b7b7b7", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:22" }
        ],
        mixed: [
            { name: "Mr. Blue Sky", artist: "ELO", image: "https://i.scdn.co/image/ab67616d0000b273e9f699f22345b2efc1f05e3a", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "5:03" },
            { name: "Matargashti", artist: "Mohit Chauhan", image: "https://i.scdn.co/image/ab67616d0000b273c7c7c7c7c7c7c7c7c7c7c7c7", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "4:12" },
            { name: "Enjoy Enjaami", artist: "Dhee, Arivu", image: "https://i.scdn.co/image/ab67616d0000b273d7d7d7d7d7d7d7d7d7d7d7d7", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "4:42" },
            { name: "Hey Dinakara", artist: "Vijay Prakash", image: "https://i.scdn.co/image/ab67616d0000b273f7f7f7f7f7f7f7f7f7f7f7f7", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", duration: "4:18" },
            { name: "Inkem Inkem", artist: "Sid Sriram", image: "https://i.scdn.co/image/ab67616d0000b273f7f7f7f7f7f7f7f7f7f7f7f7", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", duration: "4:35" }
        ]
    }
};

// DOM Elements
let video, canvas, ctx;
let emotionOverlay, emotionResult;
let currentScreen = 'welcome-screen';

// Face Detection Setup
let modelsLoaded = false;

async function loadModels() {
    try {
        const MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model/';
        await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
        await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
        modelsLoaded = true;
        console.log('Face detection models loaded successfully');
    } catch (error) {
        console.error('Error loading models:', error);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
    // Load face detection models
    await loadModels();
    
    // Setup event listeners
    setupEventListeners();
});

function setupEventListeners() {
    // Welcome screen
    document.getElementById('start-btn').addEventListener('click', startCamera);
    
    // Camera screen
    document.getElementById('capture-btn').addEventListener('click', captureEmotion);
    document.getElementById('retake-btn').addEventListener('click', resetCamera);
    
    // Questions screen
    document.getElementById('next-btn').addEventListener('click', nextQuestion);
    document.getElementById('prev-btn').addEventListener('click', previousQuestion);
    
    // Results screen
    document.getElementById('restart-btn').addEventListener('click', restart);
    document.getElementById('spotify-btn').addEventListener('click', openSpotify);
}

function initializeMusicPlayer() {
    // Get all player elements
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
    
    // Set initial volume
    audioPlayer.volume = 0.7;
    
    // Player controls
    playPauseBtn.addEventListener('click', togglePlayPause);
    document.getElementById('prev-track-btn').addEventListener('click', playPreviousTrack);
    document.getElementById('next-track-btn').addEventListener('click', playNextTrack);
    document.getElementById('player-close').addEventListener('click', stopPlayback);
    
    // Volume controls
    volumeSlider.addEventListener('input', (e) => {
        audioPlayer.volume = e.target.value / 100;
        appState.isMuted = false;
        updateVolumeIcon();
    });
    
    volumeBtn.addEventListener('click', toggleMute);
    
    // Progress bar
    progressTrack.addEventListener('click', seek);
    
    // Audio events
    audioPlayer.addEventListener('timeupdate', updateProgress);
    audioPlayer.addEventListener('loadedmetadata', () => {
        timeTotal.textContent = formatTime(audioPlayer.duration);
    });
    audioPlayer.addEventListener('ended', playNextTrack);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (currentScreen === 'results-screen') {
            if (e.code === 'Space') {
                e.preventDefault();
                togglePlayPause();
            } else if (e.code === 'ArrowRight') {
                playNextTrack();
            } else if (e.code === 'ArrowLeft') {
                playPreviousTrack();
            }
        }
    });
}

async function startCamera() {
    try {
        switchScreen('camera-screen');
        
        video = document.getElementById('video');
        canvas = document.getElementById('canvas');
        ctx = canvas.getContext('2d');
        emotionOverlay = document.getElementById('emotion-overlay');
        emotionResult = document.getElementById('emotion-result');
        
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: 'user' } 
        });
        
        video.srcObject = stream;
        video.play();
        
        video.addEventListener('loadedmetadata', () => {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            detectEmotions();
        });
    } catch (error) {
        console.error('Error accessing camera:', error);
        alert('Unable to access camera. Please ensure you have granted camera permissions.');
    }
}

async function detectEmotions() {
    if (!modelsLoaded) return;
    
    const detections = await faceapi.detectAllFaces(
        video, 
        new faceapi.TinyFaceDetectorOptions()
    ).withFaceExpressions();
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (detections.length > 0) {
        const expressions = detections[0].expressions;
        const dominantEmotion = Object.keys(expressions).reduce((a, b) => 
            expressions[a] > expressions[b] ? a : b
        );
        
        const confidence = expressions[dominantEmotion];
        
        // Map face-api emotions to our emotion categories
        const emotionMap = {
            'happy': 'happy',
            'sad': 'sad',
            'angry': 'angry',
            'surprised': 'surprised',
            'neutral': 'neutral',
            'disgusted': 'angry',
            'fearful': 'neutral'
        };
        
        appState.detectedEmotion = emotionMap[dominantEmotion] || 'neutral';
        appState.emotionConfidence = confidence;
        
        // Show detection overlay
        emotionOverlay.innerHTML = `
            <strong>Detected: ${dominantEmotion}</strong>
            <br>Confidence: ${(confidence * 100).toFixed(1)}%
        `;
        emotionOverlay.classList.add('active');
        
        // Draw face box
        const box = detections[0].detection.box;
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 3;
        ctx.strokeRect(box.x, box.y, box.width, box.height);
    } else {
        emotionOverlay.classList.remove('active');
    }
    
    requestAnimationFrame(detectEmotions);
}

function captureEmotion() {
    if (!appState.detectedEmotion) {
        alert('Please position your face in the frame');
        return;
    }
    
    // Stop camera
    const stream = video.srcObject;
    const tracks = stream.getTracks();
    tracks.forEach(track => track.stop());
    
    // Show captured emotion
    emotionResult.innerHTML = `
        <div class="detected-emotion">
            ${appState.detectedEmotion.charAt(0).toUpperCase() + appState.detectedEmotion.slice(1)} Mood Detected
        </div>
    `;
    
    // Move to questions after a delay
    setTimeout(() => {
        loadQuestions();
    }, 1500);
}

function resetCamera() {
    appState.detectedEmotion = null;
    emotionResult.innerHTML = '';
    startCamera();
}

function loadQuestions() {
    switchScreen('questions-screen');
    appState.currentQuestion = 0;
    appState.answers = [];
    
    // Use detected emotion or default to neutral
    const emotionKey = appState.detectedEmotion || 'neutral';
    const emotionQuestions = questions[emotionKey] || questions.neutral;
    
    displayQuestion(emotionQuestions[0]);
    updateProgress();
}

function displayQuestion(question) {
    const container = document.getElementById('question-container');
    
    container.innerHTML = `
        <div class="question">
            <h3>${question.question}</h3>
            <div class="options">
                ${question.options.map((option, index) => `
                    <div class="option" data-value="${option.value}">
                        <span class="option-label">${option.label}</span>
                        <span class="option-description">${option.description}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    // Add click listeners to options
    container.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', () => selectOption(option));
    });
    
    // Restore previous answer if exists
    if (appState.answers[appState.currentQuestion]) {
        const selectedValue = appState.answers[appState.currentQuestion];
        const selectedOption = container.querySelector(`[data-value="${selectedValue}"]`);
        if (selectedOption) {
            selectedOption.classList.add('selected');
        }
    }
}

function selectOption(optionElement) {
    // Remove previous selection
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Select new option
    optionElement.classList.add('selected');
    
    // Store answer
    const value = optionElement.getAttribute('data-value');
    appState.answers[appState.currentQuestion] = value;
}

function nextQuestion() {
    const emotionKey = appState.detectedEmotion || 'neutral';
    const emotionQuestions = questions[emotionKey] || questions.neutral;
    
    if (!appState.answers[appState.currentQuestion]) {
        alert('Please select an option');
        return;
    }
    
    if (appState.currentQuestion < emotionQuestions.length - 1) {
        appState.currentQuestion++;
        displayQuestion(emotionQuestions[appState.currentQuestion]);
        updateProgress();
        updateNavigationButtons();
    } else {
        // All questions answered
        generateRecommendations();
    }
}

function previousQuestion() {
    if (appState.currentQuestion > 0) {
        appState.currentQuestion--;
        const emotionKey = appState.detectedEmotion || 'neutral';
        const emotionQuestions = questions[emotionKey] || questions.neutral;
        displayQuestion(emotionQuestions[appState.currentQuestion]);
        updateProgress();
        updateNavigationButtons();
    }
}

function updateProgress() {
    const emotionKey = appState.detectedEmotion || 'neutral';
    const emotionQuestions = questions[emotionKey] || questions.neutral;
    const progress = ((appState.currentQuestion + 1) / emotionQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
}

function updateNavigationButtons() {
    const emotionKey = appState.detectedEmotion || 'neutral';
    const emotionQuestions = questions[emotionKey] || questions.neutral;
    
    document.getElementById('prev-btn').disabled = appState.currentQuestion === 0;
    document.getElementById('next-btn').textContent = 
        appState.currentQuestion === emotionQuestions.length - 1 ? 'Get Recommendations' : 'Next';
}

async function generateRecommendations() {
    switchScreen('loading-screen');
    
    const loadingTexts = [
        'Analyzing your emotional state...',
        'Processing your preferences...',
        'Consulting our music experts...',
        'Curating the perfect playlist...',
        'Almost there...'
    ];
    
    let textIndex = 0;
    const loadingElement = document.getElementById('loading-text');
    
    const interval = setInterval(() => {
        loadingElement.textContent = loadingTexts[textIndex];
        textIndex = (textIndex + 1) % loadingTexts.length;
    }, 800);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 4000));
    
    clearInterval(interval);
    
    // Get recommendations based on emotion, language, and mood
    const emotionKey = appState.detectedEmotion || 'neutral';
    const language = appState.answers[0]; // First answer is always language
    const moodVibe = appState.answers[1]; // Second answer is mood/vibe
    
    console.log('Generating playlist for:', { emotionKey, language, moodVibe });
    
    // Get the appropriate playlist
    let playlist = [];
    
    if (musicDatabase[emotionKey]) {
        const emotionMusic = musicDatabase[emotionKey];
        
        // If emotion has language categories
        if (emotionMusic[language]) {
            // If it has sub-categories by vibe
            if (typeof emotionMusic[language] === 'object' && emotionMusic[language][moodVibe]) {
                playlist = emotionMusic[language][moodVibe];
            } 
            // If it's a direct array (like sad, neutral, etc.)
            else if (Array.isArray(emotionMusic[language])) {
                playlist = emotionMusic[language];
            }
            // Otherwise use the language category as-is
            else {
                // Try to get any available vibe from this language
                const vibes = Object.keys(emotionMusic[language]);
                if (vibes.length > 0) {
                    playlist = emotionMusic[language][vibes[0]];
                }
            }
        }
    }
    
    // Fallback to English if no playlist found
    if (playlist.length === 0) {
        console.log('No playlist found, using fallback');
        if (musicDatabase[emotionKey] && musicDatabase[emotionKey].english) {
            if (Array.isArray(musicDatabase[emotionKey].english)) {
                playlist = musicDatabase[emotionKey].english;
            } else {
                const vibes = Object.keys(musicDatabase[emotionKey].english);
                if (vibes.length > 0) {
                    playlist = musicDatabase[emotionKey].english[vibes[0]];
                }
            }
        }
    }
    
    // Final fallback - use any available emotion
    if (playlist.length === 0) {
        playlist = [
            { name: "Placeholder Track", artist: "Artist", image: "https://i.scdn.co/image/ab67616d0000b273726d48d93d02e1271774f023", preview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "3:00" }
        ];
    }
    
    appState.recommendations = playlist;
    displayResults();
}

// Music Player Functions
function loadTrack(index) {
    if (index < 0 || index >= appState.recommendations.length) return;
    
    appState.currentTrackIndex = index;
    const track = appState.recommendations[index];
    
    // Update player UI
    playerImage.src = track.image;
    playerTrackName.textContent = track.name;
    playerArtistName.textContent = track.artist;
    
    // Load audio
    audioPlayer.src = track.preview;
    audioPlayer.load();
    
    // Update track cards
    updateTrackCards();
}

function playTrack(index) {
    loadTrack(index);
    audioPlayer.play().then(() => {
        appState.isPlaying = true;
        updatePlayButton();
    }).catch(error => {
        console.error('Error playing audio:', error);
    });
}

function togglePlayPause() {
    if (appState.isPlaying) {
        audioPlayer.pause();
        appState.isPlaying = false;
    } else {
        audioPlayer.play().then(() => {
            appState.isPlaying = true;
        }).catch(error => {
            console.error('Error playing audio:', error);
        });
    }
    updatePlayButton();
}

function playNextTrack() {
    const nextIndex = (appState.currentTrackIndex + 1) % appState.recommendations.length;
    playTrack(nextIndex);
}

function playPreviousTrack() {
    const prevIndex = appState.currentTrackIndex === 0 
        ? appState.recommendations.length - 1 
        : appState.currentTrackIndex - 1;
    playTrack(prevIndex);
}

function stopPlayback() {
    audioPlayer.pause();
    audioPlayer.currentTime = 0;
    appState.isPlaying = false;
    updatePlayButton();
    updateTrackCards();
}

function updatePlayButton() {
    if (appState.isPlaying) {
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
    } else {
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
    }
}

function updateProgress() {
    if (audioPlayer.duration) {
        const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progressBarFill.style.width = `${progress}%`;
        progressHandle.style.left = `${progress}%`;
        timeCurrent.textContent = formatTime(audioPlayer.currentTime);
    }
}

function seek(e) {
    const rect = progressTrack.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const percentage = clickX / width;
    
    if (audioPlayer.duration) {
        audioPlayer.currentTime = percentage * audioPlayer.duration;
    }
}

function toggleMute() {
    if (appState.isMuted) {
        audioPlayer.volume = volumeSlider.value / 100;
        appState.isMuted = false;
    } else {
        audioPlayer.volume = 0;
        appState.isMuted = true;
    }
    updateVolumeIcon();
}

function updateVolumeIcon() {
    if (appState.isMuted || audioPlayer.volume === 0) {
        volumeIcon.style.display = 'none';
        muteIcon.style.display = 'block';
    } else {
        volumeIcon.style.display = 'block';
        muteIcon.style.display = 'none';
    }
}

function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function updateTrackCards() {
    const trackCards = document.querySelectorAll('.track-card');
    trackCards.forEach((card, index) => {
        if (index === appState.currentTrackIndex && appState.isPlaying) {
            card.classList.add('playing');
        } else {
            card.classList.remove('playing');
        }
    });
}

function displayResults() {
    switchScreen('results-screen');
    
    // Initialize music player
    initializeMusicPlayer();
    
    const emotionKey = appState.detectedEmotion || 'neutral';
    const moodDescriptions = {
        happy: 'You\'re radiating positive energy! Here are some uplifting tracks to amplify your joy.',
        sad: 'We\'re here for you. These songs will help you process your emotions.',
        neutral: 'Perfectly balanced. These tracks will enhance your current state.',
        angry: 'Channel that energy! These powerful songs match your intensity.',
        surprised: 'What a moment! These unexpected gems will keep you on your toes.'
    };
    
    document.getElementById('mood-summary').innerHTML = `
        <h3>Your ${emotionKey.charAt(0).toUpperCase() + emotionKey.slice(1)} Playlist</h3>
        <p>${moodDescriptions[emotionKey] || moodDescriptions.neutral}</p>
    `;
    
    const playlistContainer = document.getElementById('playlist-container');
    playlistContainer.innerHTML = appState.recommendations.map((track, index) => `
        <div class="track-card" data-index="${index}">
            <div class="track-image-container">
                <img src="${track.image}" alt="${track.name}" class="track-image">
                <div class="track-play-overlay">
                    <button class="track-play-btn">
                        <svg viewBox="0 0 24 24" fill="none">
                            <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="track-info">
                <div class="track-name">${track.name}</div>
                <div class="track-artist">${track.artist}</div>
                <div class="track-duration">
                    <svg viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                        <path d="M12 6V12L16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                    ${track.duration}
                    <div class="track-equalizer">
                        <div class="eq-bar"></div>
                        <div class="eq-bar"></div>
                        <div class="eq-bar"></div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add click listeners to track cards
    const trackCards = document.querySelectorAll('.track-card');
    trackCards.forEach(card => {
        card.addEventListener('click', () => {
            const index = parseInt(card.getAttribute('data-index'));
            playTrack(index);
        });
    });
    
    // Auto-play first track
    setTimeout(() => {
        playTrack(0);
    }, 500);
}

function openSpotify() {
    const emotionKey = appState.detectedEmotion || 'neutral';
    const query = encodeURIComponent(`${emotionKey} mood playlist`);
    window.open(`https://open.spotify.com/search/${query}`, '_blank');
}

function restart() {
    // Stop music if playing
    if (audioPlayer) {
        stopPlayback();
    }
    
    appState.detectedEmotion = null;
    appState.emotionConfidence = 0;
    appState.answers = [];
    appState.currentQuestion = 0;
    appState.recommendations = [];
    appState.currentTrackIndex = 0;
    appState.isPlaying = false;
    
    switchScreen('welcome-screen');
}

function switchScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    document.getElementById(screenId).classList.add('active');
    currentScreen = screenId;
}
