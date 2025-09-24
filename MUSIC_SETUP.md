# 🎵 Background Music Setup Guide

## 🎧 Built-in Chill Beats Collection

The Higher Notes now comes with **8 high-quality royalty-free beats** ready to play:

1. **Chill Lofi Hip Hop** - Perfect for gaming sessions
2. **Midnight Study Vibes** - Late night gaming atmosphere  
3. **Coffee Shop Jazz** - Smooth and relaxing
4. **Rainy Day Chill** - Ambient and peaceful
5. **Synthwave Dreams** - Retro gaming vibes
6. **Focus Flow** - Concentration-enhancing beats
7. **Sunset Groove** - Warm and mellow
8. **Late Night Coding** - Perfect for focused gameplay

### Quick Start
1. Go to **Settings → Audio**
2. Toggle **"Background Music"** ON
3. Music player appears in bottom-left corner
4. Use ⏮️/▶️/⏭️ controls to browse tracks

### Console Commands for Beat Testing
```javascript
// See all available beats
showAvailableBeats()

// Play a specific beat (0-7)
playBeat(0)  // Plays "Chill Lofi Hip Hop"
playBeat(3)  // Plays "Rainy Day Chill"

// Play a random beat
playRandomBeat()

// Test the system
testBackgroundMusic()
```

## How to Add Your Own Background Music

Want to add more music? Here are several ways to expand your collection:

### Option 1: YouTube to MP3 (Personal Use Only)

1. **Convert the YouTube video to MP3:**
   - Go to a YouTube to MP3 converter like:
     - y2mate.com
     - mp3converter.net
     - ytmp3.cc
   - Paste your YouTube URL: `https://www.youtube.com/watch?v=8UVNT4wvIGY`
   - Download the MP3 file

2. **Host the file online:**
   - Upload to Google Drive, Dropbox, or similar service
   - Get a direct download link
   - Or host it on your own server

3. **Add to the game:**
   ```javascript
   // Open browser console (F12) and run:
   window.backgroundMusic.addCustomTrack(
     "Your Song Name", 
     "Artist Name", 
     "https://your-direct-mp3-url.mp3"
   );
   ```

### Option 2: Use Your Own Audio Files

1. **Add your MP3 file to the project folder**
2. **Reference it in the code:**
   ```javascript
   window.backgroundMusic.addCustomTrack(
     "My Song", 
     "My Artist", 
     "./path/to/your-song.mp3"
   );
   ```

### Option 3: Use Royalty-Free Alternatives

Find similar music from:
- **Freesound.org** - Free sound effects and music
- **Pixabay Music** - Royalty-free music
- **YouTube Audio Library** - Free music for creators
- **Incompetech** - Kevin MacLeod's royalty-free music

### Option 4: Streaming Services (Advanced)

For developers who want to integrate with streaming services:
- Spotify Web API (requires authentication)
- SoundCloud API
- Apple Music API

## How to Use the Background Music System

### Enable/Disable Background Music
- Go to Settings (⚙️ icon)
- Toggle "Background Music" on/off
- The music player will appear in the bottom-left corner

### Music Player Controls
- **▶️/⏸️** - Play/Pause
- **⏮️** - Previous track
- **⏭️** - Next track
- **Click cover** - Additional info/controls

### Console Commands

Open browser console (F12) and try these commands:

```javascript
// Add a custom track
window.backgroundMusic.addCustomTrack("Song Name", "Artist", "URL");

// Play/pause
window.backgroundMusic.toggle();

// Set volume (0.0 to 1.0)
window.backgroundMusic.setVolume(0.5);

// Switch to next track
window.backgroundMusic.nextTrack();

// Get help for adding YouTube-like songs
addYouTubeLikeSong();
```

## Technical Notes

- **Supported formats:** MP3, WAV, OGG, AAC
- **CORS:** Make sure your audio files are served with proper CORS headers
- **File size:** Keep files under 10MB for better performance
- **Looping:** Background music will loop automatically
- **Integration:** Background music will pause the built-in lofi music generator

## Troubleshooting

### Music won't play?
1. Check browser console for errors
2. Ensure the audio URL is accessible
3. Try a different audio format
4. Check if CORS is properly configured

### No sound?
1. Check if browser audio is muted
2. Verify the volume slider in settings
3. Try clicking somewhere on the page first (browsers require user interaction)

### Music player not visible?
1. Check if background music is enabled in settings
2. Refresh the page
3. Check browser console for JavaScript errors

## Example Implementation

```javascript
// Example: Add a chill lofi track
window.backgroundMusic.addCustomTrack(
  "Lofi Hip Hop", 
  "Chill Beats", 
  "https://example.com/lofi-track.mp3",
  "https://example.com/cover-art.jpg"
);

// Enable background music
document.getElementById('music-toggle').click();
```

---

**Note:** Always respect copyright laws and only use music you have the rights to use. This system is designed for personal use and educational purposes.
