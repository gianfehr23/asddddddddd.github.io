# 🖼️ Logo Management Guide

## 🎯 Quick Start

Your game now has a complete logo management system! Here's how to customize your branding:

### 📱 From Settings (Easy Way)

1. **Go to Settings → Branding**
2. **Upload Custom Logo:** Click "📁 Upload Logo" to use your own image
3. **Quick Text Logo:** Enter 1-3 letters and click "Create" for instant branding
4. **Reset:** Use "🔄 Reset to Default" to go back to original

### 💻 From Console (Advanced)

Open browser console (F12) and use these commands:

```javascript
// See all logo management options
showLogoManager()

// Upload your own logo file
changeLogo('/images/my-logo.png')

// Create text logo with custom colors
createTextLogo('YL', {
    backgroundColor: '#ff6b6b',
    textColor: '#ffffff',
    size: 64
})

// Reset to default
logoManager.resetToDefault()
```

## 🎨 Logo Options

### 1. Upload Custom Image
- **Supported formats:** PNG, JPG, GIF, SVG
- **Max file size:** 2MB
- **Recommended size:** 64x64px for best quality
- **Auto-resize:** System automatically optimizes for favicon

### 2. Quick Text Logo
- **Characters:** 1-3 letters/numbers
- **Auto-colors:** Random beautiful color combinations
- **Instant:** Creates logo immediately
- **Examples:** "TH", "YL", "G", "123"

### 3. Advanced Logo Creation

```javascript
// Custom text logo with specific colors
logoManager.createTextLogo('ABC', {
    size: 64,                    // Logo size
    backgroundColor: '#1DB954',  // Background color
    textColor: '#ffffff',        // Text color
    fontSize: 28,               // Font size
    fontFamily: 'Poppins'       // Font family
})

// Generate from canvas (for dynamic logos)
logoManager.generateFaviconFromCanvas(myCanvas, 32)
```

## 🔧 Technical Details

### File Structure
```
/images/
├── laloquera.png          # Default logo
├── your-logo.png          # Your custom logo
├── favicon-16x16.png      # Small favicon
├── favicon-32x32.png      # Standard favicon
├── apple-touch-icon.png   # iOS home screen
└── android-chrome-*.png   # Android icons
```

### Browser Support
- **Favicon:** All modern browsers
- **Apple Touch Icon:** iOS Safari, mobile bookmarks
- **Android Chrome:** Android home screen
- **PWA Icons:** Progressive Web App support

### Logo Persistence
- **localStorage:** Your custom logo is saved automatically
- **Session:** Survives browser refresh
- **Cross-device:** Upload once, works everywhere

## 🎯 Best Practices

### Logo Design Tips
1. **Keep it simple:** Works better at small sizes
2. **High contrast:** Ensure visibility in browser tabs
3. **Square format:** Logos are displayed as squares
4. **Readable:** Text should be clear at 16x16px

### File Optimization
1. **PNG:** Best for logos with transparency
2. **JPG:** Good for photo-style logos
3. **SVG:** Perfect for vector graphics (scalable)
4. **Size:** Keep under 100KB for fast loading

### Color Schemes
```javascript
// Popular gaming color schemes
const colorSchemes = [
    { bg: '#1DB954', text: '#ffffff' }, // Spotify Green
    { bg: '#7289da', text: '#ffffff' }, // Discord Blue
    { bg: '#ff6b6b', text: '#ffffff' }, // Gaming Red
    { bg: '#4ecdc4', text: '#ffffff' }, // Teal
    { bg: '#f39c12', text: '#ffffff' }, // Orange
    { bg: '#9b59b6', text: '#ffffff' }  // Purple
];
```

## 🚀 Advanced Features

### Dynamic Logo Updates
```javascript
// Change logo based on game state
function updateLogoForGameMode(mode) {
    const logos = {
        spotify: '/images/spotify-logo.png',
        youtube: '/images/youtube-logo.png',
        default: '/images/laloquera.png'
    };
    logoManager.changeLogo(logos[mode] || logos.default);
}
```

### Logo Animation
```javascript
// Animate logo changes
logoManager.changeLogo('/images/new-logo.png');
// Logo fades in automatically with CSS transitions
```

### Multiple Logo Sizes
```javascript
// Set different logos for different contexts
logoManager.changeLogo('/images/main-logo.png', {
    favicon16: '/images/favicon-16.png',
    favicon32: '/images/favicon-32.png',
    appleTouchIcon: '/images/apple-icon.png'
});
```

## 🛠️ Troubleshooting

### Logo not showing?
1. Check file path is correct
2. Ensure image file exists
3. Try refreshing the page
4. Check browser console for errors

### Logo too blurry?
1. Use higher resolution image (64x64px minimum)
2. Try PNG format instead of JPG
3. Avoid upscaling small images

### Logo not saving?
1. Check if localStorage is enabled
2. Try incognito/private mode
3. Clear browser cache and try again

### Console Commands Not Working?
```javascript
// Check if logo manager is loaded
console.log(window.logoManager ? '✅ Loaded' : '❌ Not loaded');

// Reload logo manager
location.reload();
```

## 📱 Mobile Optimization

Your logo automatically works on:
- **iOS:** Home screen icon when "Add to Home Screen"
- **Android:** Chrome home screen shortcut
- **PWA:** Progressive Web App icon
- **Bookmarks:** Browser bookmark favicon

---

**🎮 Ready to brand your game? Go to Settings → Branding and start customizing!**
