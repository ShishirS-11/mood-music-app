/**
 * MoodTune Configuration File
 * 
 * SPOTIFY API SETUP INSTRUCTIONS:
 * ================================
 * 
 * 1. Go to https://developer.spotify.com/dashboard
 * 2. Log in with your Spotify account (or create one)
 * 3. Click "Create App"
 * 4. Fill in the details:
 *    - App Name: "MoodTune" (or your preferred name)
 *    - App Description: "Mood-based music recommendation app"
 *    - Redirect URI: http://localhost:8000/ (for local testing)
 *                    https://YOUR_USERNAME.github.io/mood-music-app/ (for GitHub Pages)
 * 5. Accept the terms and click "Create"
 * 6. You'll see your Client ID - copy it
 * 7. Click "Show Client Secret" and copy that too
 * 8. Replace the values below with your actual credentials
 * 
 * IMPORTANT NOTES:
 * ================
 * - NEVER commit your Client Secret to public repositories
 * - For production, use environment variables or a backend server
 * - The current app uses mock data - real Spotify integration requires OAuth 2.0
 * - Spotify preview URLs are only 30 seconds long
 */

const SPOTIFY_CONFIG = {
    // Replace this with your actual Spotify Client ID
    CLIENT_ID: 'YOUR_SPOTIFY_CLIENT_ID_HERE',
    
    // Replace this with your actual Spotify Client Secret
    // WARNING: Never expose this in production! Use a backend server instead.
    CLIENT_SECRET: 'YOUR_SPOTIFY_CLIENT_SECRET_HERE',
    
    // Your redirect URI (must match what you set in Spotify Dashboard)
    REDIRECT_URI: window.location.origin + window.location.pathname,
    
    // Spotify API endpoints
    AUTH_ENDPOINT: 'https://accounts.spotify.com/authorize',
    TOKEN_ENDPOINT: 'https://accounts.spotify.com/api/token',
    API_BASE: 'https://api.spotify.com/v1',
    
    // Scopes needed for the app (what permissions you're requesting)
    SCOPES: [
        'user-read-private',
        'user-read-email',
        'playlist-read-private',
        'user-top-read'
    ].join(' '),
    
    // Set to false once you've added your credentials and want to use real Spotify API
    USE_MOCK_API: true
};

// How to use real Spotify API:
// =============================
// 
// 1. Replace CLIENT_ID and CLIENT_SECRET above with your actual values
// 2. Set USE_MOCK_API to false
// 3. Implement the OAuth flow in app.js (example code below)
// 
// Example OAuth implementation:
/*
async function authenticateSpotify() {
    const params = new URLSearchParams({
        client_id: SPOTIFY_CONFIG.CLIENT_ID,
        response_type: 'code',
        redirect_uri: SPOTIFY_CONFIG.REDIRECT_URI,
        scope: SPOTIFY_CONFIG.SCOPES
    });
    
    window.location = `${SPOTIFY_CONFIG.AUTH_ENDPOINT}?${params.toString()}`;
}

async function getSpotifyToken(code) {
    const response = await fetch(SPOTIFY_CONFIG.TOKEN_ENDPOINT, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Authorization': 'Basic ' + btoa(SPOTIFY_CONFIG.CLIENT_ID + ':' + SPOTIFY_CONFIG.CLIENT_SECRET)
        },
        body: new URLSearchParams({
            grant_type: 'authorization_code',
            code: code,
            redirect_uri: SPOTIFY_CONFIG.REDIRECT_URI
        })
    });
    
    return await response.json();
}

async function getRecommendations(token, mood, language) {
    // Spotify doesn't have direct mood/language parameters
    // You'll need to map moods to Spotify's audio features
    // and use market codes for language preferences
    
    const params = new URLSearchParams({
        seed_genres: getMoodGenres(mood),
        market: getLanguageMarket(language),
        limit: 10,
        target_valence: getMoodValence(mood),
        target_energy: getMoodEnergy(mood)
    });
    
    const response = await fetch(
        `${SPOTIFY_CONFIG.API_BASE}/recommendations?${params.toString()}`,
        {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
    );
    
    return await response.json();
}
*/

// Export config for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SPOTIFY_CONFIG;
}
