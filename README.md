# 🎵 MoodTune - AI-Powered Mood-Based Song Recommendation

A sophisticated web application that uses facial emotion recognition and personalized questions to curate the perfect music playlist for your current mood.

![MoodTune Banner](https://img.shields.io/badge/Status-Live-success) ![License](https://img.shields.io/badge/License-MIT-blue)

## ✨ Features

- **🎭 Facial Emotion Recognition**: Uses AI-powered face detection to identify your current emotional state
- **💬 Interactive Questionnaire**: Follow-up questions to refine music recommendations
- **🌍 Multi-Language Support**: Choose from English, Hindi, Kannada, Tamil, Telugu, or Mixed playlists
- **🎵 Integrated Music Player**: Play songs directly in the browser with full playback controls
  - Play/Pause, Next/Previous track controls
  - Seek bar for jumping to any part of the song
  - Volume control with mute option
  - Keyboard shortcuts (Space to play/pause, Arrow keys to navigate)
  - Visual now-playing indicator with animated equalizer
- **🎨 Beautiful Modern UI**: Sleek, animated interface with gradient backgrounds
- **🎶 Spotify Integration**: Get personalized playlists based on your mood (optional)
- **📱 Responsive Design**: Works seamlessly on desktop and mobile devices
- **🔒 Privacy-First**: All face detection happens locally in your browser

## 🌐 Language Support

MoodTune supports multiple languages and regional music:

- **English** - International hits and classics
- **Hindi** - Bollywood, Indie Hindi, and regional favorites
- **Kannada** - Sandalwood songs and Kannada pop
- **Tamil** - Kollywood tracks and Tamil indie
- **Telugu** - Tollywood hits and Telugu music
- **Mixed** - Best songs from all languages combined

Each language category has curated playlists for different emotions (happy, sad, neutral, angry, surprised) and moods!

## 🚀 Live Demo

Visit the live demo: [Your GitHub Pages URL]

## 🛠️ Technologies Used

- **HTML5/CSS3**: Modern, responsive design
- **JavaScript (ES6+)**: Interactive functionality
- **face-api.js**: Real-time face detection and emotion recognition
- **Spotify Web API**: Music recommendations (optional)
- **GitHub Pages**: Free hosting

## 📋 Prerequisites

- Modern web browser with camera access (Chrome, Firefox, Safari, Edge)
- (Optional) Spotify Developer Account for live API integration

## 🎯 Quick Start

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/mood-music-app.git
   cd mood-music-app
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve
   ```

3. **Grant camera permissions**
   - When prompted, allow camera access for emotion detection

### Deploy to GitHub Pages

1. **Create a GitHub repository**
   - Go to GitHub and create a new repository named `mood-music-app`

2. **Push your code**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: MoodTune app"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/mood-music-app.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository settings
   - Navigate to "Pages" section
   - Under "Source", select "main" branch
   - Click "Save"
   - Your site will be live at: `https://YOUR_USERNAME.github.io/mood-music-app/`

## 🔑 Spotify API Setup

### Where to Add Your Spotify API Keys

1. **Get Your Credentials**:
   - Visit [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
   - Log in and click "Create App"
   - Fill in app details and get your Client ID and Client Secret

2. **Add Keys to config.js**:
   ```javascript
   const SPOTIFY_CONFIG = {
       CLIENT_ID: 'your_actual_client_id_here',
       CLIENT_SECRET: 'your_actual_client_secret_here',
       USE_MOCK_API: false  // Change to false to use real API
   };
   ```

3. **Set Redirect URI** in Spotify Dashboard:
   - For local testing: `http://localhost:8000/`
   - For GitHub Pages: `https://YOUR_USERNAME.github.io/mood-music-app/`

4. **Important Security Notes**:
   - ⚠️ **Never** commit `CLIENT_SECRET` to public repositories
   - For production apps, implement OAuth on a backend server
   - The current app uses client-side auth for demo purposes only

### Current Setup (Demo Mode)

The app currently uses:
- **Mock music database** with curated playlists
- **SoundHelix** placeholder audio URLs (royalty-free)
- **No Spotify API calls** required to test the app

This allows you to test all features without Spotify API credentials!

## 🔧 Spotify API Integration (Optional)

To use real Spotify recommendations instead of mock data:

1. **Create Spotify Developer Account**
   - Visit [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
   - Create a new app
   - Note your Client ID and Client Secret

2. **Update Configuration**
   - Open `app.js`
   - Replace `YOUR_SPOTIFY_CLIENT_ID` with your actual Client ID
   - Set `USE_MOCK_API: false`

3. **Add Redirect URI**
   - In Spotify Dashboard, add your GitHub Pages URL to Redirect URIs
   - Format: `https://YOUR_USERNAME.github.io/mood-music-app/`

4. **Implement Authorization Flow**
   - The current implementation uses mock data for simplicity
   - For production, implement OAuth 2.0 flow (see Spotify documentation)

### Customize Music Database

Edit the `musicDatabase` object in `app.js` to add your own songs:

```javascript
musicDatabase = {
    happy: {
        english: {
            energetic: [
                {
                    name: "Your Song Name",
                    artist: "Artist Name",
                    image: "https://path-to-album-art.jpg",
                    preview: "https://path-to-audio-file.mp3",
                    duration: "3:45"
                }
                // Add more songs...
            ]
        },
        hindi: {
            // Your Hindi songs...
        }
        // Add more languages...
    }
    // Add more emotions...
};
```

Each song needs:
- `name`: Track title
- `artist`: Artist name
- `image`: Album artwork URL (recommended: 300x300px)
- `preview`: Audio file URL (MP3 format recommended)
- `duration`: Track length (MM:SS format)

## 🎵 Using Your Own Audio Files

The demo uses placeholder audio URLs. To use real music:

**Option 1: Spotify Preview URLs**
- Use Spotify API to get 30-second preview URLs
- These are officially provided by Spotify for each track

**Option 2: Host Your Own Audio**
- Upload MP3 files to your repository or a CDN
- Update the `preview` URLs in `mockRecommendations` object
- Ensure you have proper licensing for the music

**Option 3: Use Free Music Services**
- Services like Free Music Archive, Jamendo, or SoundCloud
- Get embeddable/API URLs for tracks
- Update the preview URLs accordingly

**Note**: The current placeholder URLs use SoundHelix (royalty-free music) for demonstration.

## 🎨 Customization

### Change Color Scheme

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    /* Add your custom colors */
}
```

### Add More Questions

Edit the `questions` object in `app.js`:

```javascript
const questions = {
    happy: [
        {
            question: "Your custom question?",
            options: [
                { label: "Option 1", description: "Description", value: "value1" },
                // Add more options
            ]
        }
    ]
    // Add more emotion categories
};
```

### Customize Music Recommendations

Edit the `mockRecommendations` object in `app.js` to add your own curated playlists.

## 📁 Project Structure

```
mood-music-app/
├── index.html          # Main HTML file
├── styles.css          # All styling and animations
├── app.js              # Application logic and face detection
├── README.md           # This file
└── LICENSE             # MIT License
```

## 🔐 Privacy & Security

- **No Data Collection**: All face detection happens locally in your browser
- **No Storage**: No user data is stored or transmitted
- **Camera Access**: Only used for emotion detection, never recorded
- **Open Source**: Full transparency - review the code yourself

## 🐛 Troubleshooting

### Camera Not Working
- Ensure your browser has camera permissions
- Try HTTPS (required for camera access)
- Check if another app is using the camera

### Emotion Detection Issues
- Ensure good lighting
- Face the camera directly
- Wait for models to load (check browser console)

### GitHub Pages Not Loading
- Ensure repository is public
- Check Pages settings in repository
- Wait a few minutes for deployment

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Future Enhancements

- [ ] Full Spotify OAuth integration
- [ ] Save favorite playlists
- [ ] Share playlists with friends
- [ ] More emotion categories
- [ ] Multi-language support
- [ ] Dark/Light mode toggle
- [ ] Export playlists to other platforms

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [face-api.js](https://github.com/justadudewhohacks/face-api.js/) - Face detection library
- [Spotify Web API](https://developer.spotify.com/documentation/web-api/) - Music data
- [Google Fonts](https://fonts.google.com/) - Poppins font
- Icons and design inspiration from the open-source community

## 📧 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter)

Project Link: [https://github.com/YOUR_USERNAME/mood-music-app](https://github.com/YOUR_USERNAME/mood-music-app)

---

Made with ❤️ and AI | Powered by Claude & Spotify
