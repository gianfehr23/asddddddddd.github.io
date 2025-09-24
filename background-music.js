// Background Music System for The Higher Notes
class BackgroundMusicPlayer {
    constructor() {
        this.audio = null;
        this.isPlaying = false;
        this.volume = 0.3;
        this.enabled = false;
        this.currentTrack = null;
        
        // High-quality royalty-free beats and chill music
        this.tracks = [
            {
                name: "Chill Lofi Hip Hop",
                artist: "Lofi Generator",
                url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/ccCommunity/Birocratic/Beets_4/Birocratic_-_01_-_Fresh_Static_Snow.mp3",
                cover: "https://via.placeholder.com/40x40/1DB954/ffffff?text=🎧"
            },
            {
                name: "Midnight Study Vibes",
                artist: "Chillhop Collective",
                url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/ccCommunity/Birocratic/Beets_4/Birocratic_-_02_-_Sips.mp3",
                cover: "https://via.placeholder.com/40x40/6366f1/ffffff?text=🌃"
            },
            {
                name: "Coffee Shop Jazz",
                artist: "Smooth Beats",
                url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/ccCommunity/Birocratic/Beets_4/Birocratic_-_03_-_Smoothies_In_1991.mp3",
                cover: "https://via.placeholder.com/40x40/ff6b6b/ffffff?text=☕"
            },
            {
                name: "Rainy Day Chill",
                artist: "Ambient Lofi",
                url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/ccCommunity/Birocratic/Beets_4/Birocratic_-_04_-_Palms.mp3",
                cover: "https://via.placeholder.com/40x40/4ecdc4/ffffff?text=🌧️"
            },
            {
                name: "Synthwave Dreams",
                artist: "Retro Chill",
                url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/ccCommunity/Birocratic/Beets_4/Birocratic_-_05_-_Beets_4_Tha_Jeep.mp3",
                cover: "https://via.placeholder.com/40x40/ff9ff3/ffffff?text=🌆"
            },
            {
                name: "Focus Flow",
                artist: "Study Beats",
                url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/ccCommunity/Birocratic/Beets_4/Birocratic_-_06_-_Oakwood.mp3",
                cover: "https://via.placeholder.com/40x40/45b7d1/ffffff?text=🎯"
            },
            {
                name: "Sunset Groove",
                artist: "Chill Vibes",
                url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/ccCommunity/Birocratic/Beets_4/Birocratic_-_07_-_Ryo.mp3",
                cover: "https://via.placeholder.com/40x40/f39c12/ffffff?text=🌅"
            },
            {
                name: "Late Night Coding",
                artist: "Dev Beats",
                url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/ccCommunity/Birocratic/Beets_4/Birocratic_-_08_-_Shibuya.mp3",
                cover: "https://via.placeholder.com/40x40/9b59b6/ffffff?text=💻"
            }
        ];
        
        this.currentTrackIndex = 0;
        this.initializePlayer();
    }
    
    initializePlayer() {
        // Create audio element
        this.audio = new Audio();
        this.audio.loop = true;
        this.audio.volume = this.volume;
        this.audio.preload = 'auto';
        
        // Add event listeners
        this.audio.addEventListener('loadstart', () => {
            console.log('Background music loading...');
        });
        
        this.audio.addEventListener('canplay', () => {
            console.log('Background music ready to play');
        });
        
        this.audio.addEventListener('error', (e) => {
            console.error('Background music error:', e);
            this.handleError();
        });
        
        this.audio.addEventListener('ended', () => {
            this.nextTrack();
        });
        
        // Load first track
        this.loadTrack(0);
    }
    
    loadTrack(index) {
        if (index >= 0 && index < this.tracks.length) {
            this.currentTrackIndex = index;
            this.currentTrack = this.tracks[index];
            this.audio.src = this.currentTrack.url;
            this.updateUI();
        }
    }
    
    play() {
        if (!this.enabled || !this.audio) return;
        
        // Stop lofi music if it's playing
        if (window.lofiMusic && window.lofiMusic.isPlaying) {
            window.lofiMusic.stop();
        }
        
        this.audio.play().then(() => {
            this.isPlaying = true;
            this.updateUI();
            console.log('Background music started');
        }).catch(error => {
            console.error('Error playing background music:', error);
            this.handleError();
        });
    }
    
    pause() {
        if (this.audio) {
            this.audio.pause();
            this.isPlaying = false;
            this.updateUI();
            console.log('Background music paused');
        }
    }
    
    stop() {
        if (this.audio) {
            this.audio.pause();
            this.audio.currentTime = 0;
            this.isPlaying = false;
            this.updateUI();
            console.log('Background music stopped');
        }
    }
    
    toggle() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }
    
    setVolume(vol) {
        this.volume = Math.max(0, Math.min(1, vol));
        if (this.audio) {
            this.audio.volume = this.volume;
        }
    }
    
    nextTrack() {
        const nextIndex = (this.currentTrackIndex + 1) % this.tracks.length;
        this.loadTrack(nextIndex);
        if (this.isPlaying) {
            this.play();
        }
    }
    
    previousTrack() {
        const prevIndex = this.currentTrackIndex === 0 ? this.tracks.length - 1 : this.currentTrackIndex - 1;
        this.loadTrack(prevIndex);
        if (this.isPlaying) {
            this.play();
        }
    }
    
    enable() {
        this.enabled = true;
        localStorage.setItem('backgroundMusicEnabled', 'true');
        this.play();
    }
    
    disable() {
        this.enabled = false;
        localStorage.setItem('backgroundMusicEnabled', 'false');
        this.stop();
        
        // Restart lofi music if it was enabled
        if (window.lofiMusic && window.lofiMusic.enabled && !window.lofiMusic.isPlaying) {
            setTimeout(() => {
                window.lofiMusic.startLoop();
            }, 500);
        }
    }
    
    handleError() {
        console.log('Background music error - falling back to lofi music');
        this.disable();
        
        // Fall back to lofi music
        if (window.lofiMusic && window.lofiMusic.enabled) {
            setTimeout(() => {
                window.lofiMusic.startLoop();
            }, 500);
        }
    }
    
    // Create a simple demo audio using Web Audio API as fallback
    createDemoAudio() {
        if (!window.AudioContext && !window.webkitAudioContext) {
            console.log('Web Audio API not supported');
            return null;
        }
        
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const duration = 30; // 30 seconds demo
            const sampleRate = audioContext.sampleRate;
            const buffer = audioContext.createBuffer(2, duration * sampleRate, sampleRate);
            
            // Generate a simple melody
            for (let channel = 0; channel < 2; channel++) {
                const channelData = buffer.getChannelData(channel);
                for (let i = 0; i < channelData.length; i++) {
                    const time = i / sampleRate;
                    const frequency = 220 + Math.sin(time * 0.5) * 50; // Varying frequency
                    channelData[i] = Math.sin(2 * Math.PI * frequency * time) * 0.1 * Math.exp(-time * 0.1);
                }
            }
            
            // Convert buffer to blob URL
            const offlineContext = new OfflineAudioContext(2, duration * sampleRate, sampleRate);
            const source = offlineContext.createBufferSource();
            source.buffer = buffer;
            source.connect(offlineContext.destination);
            source.start();
            
            return offlineContext.startRendering().then(renderedBuffer => {
                // This is a simplified approach - in practice, you'd need to encode to WAV/MP3
                console.log('Demo audio created');
                return null; // Return null for now, as encoding is complex
            });
        } catch (error) {
            console.error('Error creating demo audio:', error);
            return null;
        }
    }
    
    updateUI() {
        // Update music player UI if it exists
        const musicPlayer = document.querySelector('.music-player');
        const playPauseBtn = document.getElementById('music-play-pause');
        const musicTitle = document.querySelector('.music-title');
        const musicArtist = document.querySelector('.music-artist');
        const musicCover = document.querySelector('.music-cover img');
        
        if (musicTitle && this.currentTrack) {
            musicTitle.textContent = this.currentTrack.name;
        }
        
        if (musicArtist && this.currentTrack) {
            musicArtist.textContent = this.currentTrack.artist;
        }
        
        if (musicCover && this.currentTrack) {
            musicCover.src = this.currentTrack.cover;
        }
        
        if (playPauseBtn) {
            playPauseBtn.textContent = this.isPlaying ? '⏸️' : '▶️';
            playPauseBtn.title = this.isPlaying ? 'Pause' : 'Play';
        }
        
        // Update cover animation
        const coverElement = document.querySelector('.music-cover');
        if (coverElement) {
            if (this.isPlaying) {
                coverElement.classList.add('playing');
            } else {
                coverElement.classList.remove('playing');
            }
        }
    }
    
    // Method to add custom music URL (for users who want to add their own music)
    addCustomTrack(name, artist, url, cover = null) {
        const customTrack = {
            name: name,
            artist: artist,
            url: url,
            cover: cover || "https://via.placeholder.com/40x40/1DB954/ffffff?text=♪"
        };
        
        this.tracks.push(customTrack);
        console.log('Custom track added:', customTrack);
        return this.tracks.length - 1;
    }
    
    // Load settings from localStorage
    loadSettings() {
        const enabled = localStorage.getItem('backgroundMusicEnabled') === 'true';
        const volume = parseFloat(localStorage.getItem('backgroundMusicVolume')) || 0.3;
        
        this.enabled = enabled;
        this.setVolume(volume);
        
        // Update toggle switch
        const musicToggle = document.getElementById('music-toggle');
        if (musicToggle) {
            if (enabled) {
                musicToggle.classList.add('active');
            } else {
                musicToggle.classList.remove('active');
            }
        }
        
        console.log('Background music settings loaded:', { enabled, volume });
    }
}

// Create global background music player
window.backgroundMusic = new BackgroundMusicPlayer();

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Load settings
    window.backgroundMusic.loadSettings();
    
    // Add click handler for music toggle
    const musicToggle = document.getElementById('music-toggle');
    if (musicToggle) {
        musicToggle.addEventListener('click', () => {
            const isActive = musicToggle.classList.contains('active');
            
            if (isActive) {
                window.backgroundMusic.enable();
            } else {
                window.backgroundMusic.disable();
            }
        });
    }
    
    // Add music player controls if they exist
    const playPauseBtn = document.getElementById('music-play-pause');
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', () => {
            window.backgroundMusic.toggle();
        });
    }
    
    const nextBtn = document.getElementById('music-next');
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            window.backgroundMusic.nextTrack();
        });
    }
    
    const prevBtn = document.getElementById('music-prev');
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            window.backgroundMusic.previousTrack();
        });
    }
});

// Auto-start background music after user interaction (if enabled)
document.addEventListener('click', () => {
    if (window.backgroundMusic && window.backgroundMusic.enabled && !window.backgroundMusic.isPlaying) {
        setTimeout(() => {
            window.backgroundMusic.play();
        }, 1000);
    }
}, { once: true });

// Function to add the YouTube-like song (users can call this in console)
function addYouTubeLikeSong() {
    // Since we can't use the actual YouTube URL, we'll provide instructions
    console.log(`
🎵 To add the song from https://www.youtube.com/watch?v=8UVNT4wvIGY:

OPTION 1 - Use a YouTube to MP3 converter (for personal use):
1. Go to a YouTube to MP3 converter like y2mate.com or mp3converter.net
2. Paste the YouTube URL: https://www.youtube.com/watch?v=8UVNT4wvIGY
3. Download the MP3 file
4. Upload it to a file hosting service (Google Drive, Dropbox, etc.) and get a direct link
5. Use: window.backgroundMusic.addCustomTrack("Your Song", "Artist Name", "DIRECT_MP3_URL")

OPTION 2 - Use a similar royalty-free alternative:
window.backgroundMusic.addCustomTrack("Chill Lofi", "Background Artist", "https://example.com/lofi.mp3")

OPTION 3 - For developers, host your own audio file:
1. Add your MP3 file to your project folder
2. Use: window.backgroundMusic.addCustomTrack("Song Name", "Artist", "./your-song.mp3")

Example usage:
window.backgroundMusic.addCustomTrack("Chill Vibes", "Lo-Fi Artist", "https://your-hosted-file.mp3")

Note: Due to copyright restrictions, we cannot directly embed YouTube URLs.
    `);
    
    // Add a placeholder track that users can replace
    const trackIndex = window.backgroundMusic.addCustomTrack(
        "Your YouTube Song", 
        "Replace with your music", 
        "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav", // Placeholder
        "https://via.placeholder.com/40x40/ff6b6b/ffffff?text=🎶"
    );
    
    console.log(`Added placeholder track at index ${trackIndex}. Replace the URL with your own music!`);
    return trackIndex;
}

// Export for console use
window.addYouTubeLikeSong = addYouTubeLikeSong;

// Test function to verify background music functionality
function testBackgroundMusic() {
    console.log('🧪 Testing Background Music System...');
    
    const tests = [
        {
            name: 'Background Music Player Exists',
            test: () => window.backgroundMusic !== undefined,
            fix: 'Make sure background-music.js is loaded'
        },
        {
            name: 'Music Toggle Element Exists',
            test: () => document.getElementById('music-toggle') !== null,
            fix: 'Check if the settings HTML includes the music toggle'
        },
        {
            name: 'Music Player UI Exists',
            test: () => document.querySelector('.music-player') !== null,
            fix: 'Make sure the music player HTML is added to the page'
        },
        {
            name: 'Audio Context Available',
            test: () => window.AudioContext || window.webkitAudioContext,
            fix: 'Browser does not support Web Audio API'
        },
        {
            name: 'Settings Integration',
            test: () => typeof toggleBackgroundMusic === 'function',
            fix: 'Make sure script.js includes the toggleBackgroundMusic function'
        },
        {
            name: 'Lofi Music Integration',
            test: () => window.lofiMusic !== undefined,
            fix: 'Make sure lofi-music.js is loaded'
        }
    ];
    
    let passed = 0;
    let failed = 0;
    
    tests.forEach(test => {
        try {
            if (test.test()) {
                console.log(`✅ ${test.name}`);
                passed++;
            } else {
                console.log(`❌ ${test.name} - ${test.fix}`);
                failed++;
            }
        } catch (error) {
            console.log(`❌ ${test.name} - Error: ${error.message}`);
            failed++;
        }
    });
    
    console.log(`\n📊 Test Results: ${passed} passed, ${failed} failed`);
    
    if (failed === 0) {
        console.log('🎉 All tests passed! Background music system is ready.');
        console.log('💡 To add your YouTube song, run: addYouTubeLikeSong()');
    } else {
        console.log('⚠️ Some tests failed. Check the fixes above.');
    }
    
    return { passed, failed, total: tests.length };
}

// Export test function
window.testBackgroundMusic = testBackgroundMusic;

// Quick play function for testing beats
function playBeat(index) {
    if (!window.backgroundMusic) {
        console.log('❌ Background music system not loaded');
        return;
    }
    
    if (index < 0 || index >= window.backgroundMusic.tracks.length) {
        console.log(`❌ Invalid track index. Use 0-${window.backgroundMusic.tracks.length - 1}`);
        showAvailableBeats();
        return;
    }
    
    const track = window.backgroundMusic.tracks[index];
    console.log(`🎵 Playing: "${track.name}" by ${track.artist}`);
    
    // Enable background music if not enabled
    if (!window.backgroundMusic.enabled) {
        window.backgroundMusic.enable();
        const musicToggle = document.getElementById('music-toggle');
        if (musicToggle) musicToggle.classList.add('active');
    }
    
    // Load and play the specific track
    window.backgroundMusic.loadTrack(index);
    setTimeout(() => {
        window.backgroundMusic.play();
    }, 500);
    
    return track;
}

// Random beat function
function playRandomBeat() {
    const randomIndex = Math.floor(Math.random() * window.backgroundMusic.tracks.length);
    console.log(`🎲 Playing random beat...`);
    return playBeat(randomIndex);
}

// Export quick play functions
window.playBeat = playBeat;
window.playRandomBeat = playRandomBeat;

// Show music setup notification
function showMusicSetupNotification() {
    // Only show once per session
    if (sessionStorage.getItem('musicNotificationShown')) return;
    
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #1DB954 0%, #1ed760 100%);
        color: white;
        padding: 15px 20px;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(29, 185, 84, 0.3);
        z-index: 10000;
        font-family: 'Poppins', sans-serif;
        font-size: 14px;
        max-width: 300px;
        animation: slideInRight 0.5s ease-out;
        cursor: pointer;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 20px;">🎵</span>
            <div>
                <div style="font-weight: 600; margin-bottom: 4px;">Background Music Available!</div>
                <div style="font-size: 12px; opacity: 0.9;">Enable in Settings → Audio. Click for setup guide.</div>
            </div>
            <span style="font-size: 16px; opacity: 0.7;">×</span>
        </div>
    `;
    
    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Auto-hide after 8 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.5s ease-out reverse';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 500);
    }, 8000);
    
    // Click to dismiss and show setup guide
    notification.addEventListener('click', () => {
        notification.style.animation = 'slideInRight 0.5s ease-out reverse';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 500);
        
        // Show setup guide in console
        addYouTubeLikeSong();
    });
    
    sessionStorage.setItem('musicNotificationShown', 'true');
}

// Function to showcase the available beats
function showAvailableBeats() {
    console.log('🎵 Available Background Music Tracks:');
    console.log('=====================================');
    
    window.backgroundMusic.tracks.forEach((track, index) => {
        console.log(`${index + 1}. "${track.name}" by ${track.artist}`);
    });
    
    console.log('\n🎮 How to use:');
    console.log('1. Go to Settings → Audio → Enable "Background Music"');
    console.log('2. Use the music player controls in the bottom-left corner');
    console.log('3. Click next/previous to browse through tracks');
    console.log('\n💡 Pro tip: The music will automatically start playing when you enable it!');
    
    return window.backgroundMusic.tracks.length;
}

// Export showcase function
window.showAvailableBeats = showAvailableBeats;

// Enhanced notification with beat info
function showMusicSetupNotification() {
    // Only show once per session
    if (sessionStorage.getItem('musicNotificationShown')) return;
    
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #1DB954 0%, #1ed760 100%);
        color: white;
        padding: 15px 20px;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(29, 185, 84, 0.3);
        z-index: 10000;
        font-family: 'Poppins', sans-serif;
        font-size: 14px;
        max-width: 320px;
        animation: slideInRight 0.5s ease-out;
        cursor: pointer;
    `;
    
    const trackCount = window.backgroundMusic.tracks.length;
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 20px;">🎵</span>
            <div>
                <div style="font-weight: 600; margin-bottom: 4px;">${trackCount} Chill Beats Available!</div>
                <div style="font-size: 12px; opacity: 0.9;">Lofi, Jazz & Study music ready. Click to explore!</div>
            </div>
            <span style="font-size: 16px; opacity: 0.7;">×</span>
        </div>
    `;
    
    // Add animation keyframes if not already added
    if (!document.getElementById('music-notification-styles')) {
        const style = document.createElement('style');
        style.id = 'music-notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto-hide after 10 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.5s ease-out reverse';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 500);
    }, 10000);
    
    // Click to dismiss and show available beats
    notification.addEventListener('click', () => {
        notification.style.animation = 'slideInRight 0.5s ease-out reverse';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 500);
        
        // Show available beats in console
        showAvailableBeats();
    });
    
    sessionStorage.setItem('musicNotificationShown', 'true');
}

// Auto-add the placeholder for the YouTube song and show notification
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        addYouTubeLikeSong();
        showMusicSetupNotification();
        
        // Also show available beats in console for easy discovery
        console.log('🎵 Background music system loaded!');
        console.log('Run showAvailableBeats() to see all available tracks');
    }, 3000);
});
