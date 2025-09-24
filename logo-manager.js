// Logo Manager for The Higher Notes
class LogoManager {
    constructor() {
        this.currentLogo = '/images/laloquera.png';
        this.logoSizes = {
            favicon16: '/images/favicon-16x16.png',
            favicon32: '/images/favicon-32x32.png',
            appleTouchIcon: '/images/apple-touch-icon.png',
            androidChrome192: '/images/android-chrome-192x192.png',
            androidChrome512: '/images/android-chrome-512x512.png'
        };
        
        this.initializeLogoSystem();
    }
    
    initializeLogoSystem() {
        // Check if advanced logo files exist, if not, use the default
        this.checkLogoFiles();
        
        // Add meta tags for better mobile/PWA support
        this.addAdvancedMetaTags();
        
        console.log('🖼️ Logo Manager initialized');
        console.log('Current logo:', this.currentLogo);
    }
    
    checkLogoFiles() {
        // Test if logo files exist by trying to load them
        Object.entries(this.logoSizes).forEach(([key, path]) => {
            const img = new Image();
            img.onload = () => {
                console.log(`✅ Found ${key}: ${path}`);
            };
            img.onerror = () => {
                console.log(`⚠️ Missing ${key}: ${path} (using default)`);
            };
            img.src = path;
        });
    }
    
    addAdvancedMetaTags() {
        const head = document.head;
        
        // Add theme color for mobile browsers
        if (!document.querySelector('meta[name="theme-color"]')) {
            const themeColor = document.createElement('meta');
            themeColor.name = 'theme-color';
            themeColor.content = '#1DB954'; // Spotify green theme
            head.appendChild(themeColor);
        }
        
        // Add application name
        if (!document.querySelector('meta[name="application-name"]')) {
            const appName = document.createElement('meta');
            appName.name = 'application-name';
            appName.content = 'The Higher Notes';
            head.appendChild(appName);
        }
        
        // Add Apple mobile web app capable
        if (!document.querySelector('meta[name="apple-mobile-web-app-capable"]')) {
            const appleCapable = document.createElement('meta');
            appleCapable.name = 'apple-mobile-web-app-capable';
            appleCapable.content = 'yes';
            head.appendChild(appleCapable);
        }
        
        // Add Apple status bar style
        if (!document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]')) {
            const appleStatusBar = document.createElement('meta');
            appleStatusBar.name = 'apple-mobile-web-app-status-bar-style';
            appleStatusBar.content = 'black-translucent';
            head.appendChild(appleStatusBar);
        }
    }
    
    changeLogo(logoPath, sizes = null) {
        try {
            // Update main favicon
            let favicon = document.querySelector('link[rel="icon"]');
            if (!favicon) {
                favicon = document.createElement('link');
                favicon.rel = 'icon';
                favicon.type = 'image/png';
                document.head.appendChild(favicon);
            }
            favicon.href = logoPath;
            
            // Update Apple touch icon if provided
            if (sizes && sizes.appleTouchIcon) {
                let appleTouchIcon = document.querySelector('link[rel="apple-touch-icon"]');
                if (!appleTouchIcon) {
                    appleTouchIcon = document.createElement('link');
                    appleTouchIcon.rel = 'apple-touch-icon';
                    appleTouchIcon.sizes = '180x180';
                    document.head.appendChild(appleTouchIcon);
                }
                appleTouchIcon.href = sizes.appleTouchIcon;
            }
            
            // Update different favicon sizes
            if (sizes) {
                Object.entries(sizes).forEach(([key, path]) => {
                    if (key.startsWith('favicon')) {
                        const size = key.replace('favicon', '');
                        let faviconSize = document.querySelector(`link[rel="icon"][sizes="${size}x${size}"]`);
                        if (!faviconSize) {
                            faviconSize = document.createElement('link');
                            faviconSize.rel = 'icon';
                            faviconSize.type = 'image/png';
                            faviconSize.sizes = `${size}x${size}`;
                            document.head.appendChild(faviconSize);
                        }
                        faviconSize.href = path;
                    }
                });
            }
            
            this.currentLogo = logoPath;
            console.log(`✅ Logo updated to: ${logoPath}`);
            
            // Save to localStorage for persistence
            localStorage.setItem('customLogo', logoPath);
            
            return true;
        } catch (error) {
            console.error('❌ Error updating logo:', error);
            return false;
        }
    }
    
    resetToDefault() {
        this.changeLogo('/images/laloquera.png');
        localStorage.removeItem('customLogo');
        console.log('🔄 Logo reset to default');
    }
    
    loadCustomLogo() {
        const savedLogo = localStorage.getItem('customLogo');
        if (savedLogo && savedLogo !== this.currentLogo) {
            this.changeLogo(savedLogo);
            console.log('📁 Loaded custom logo from storage');
        }
    }
    
    // Generate favicon from canvas (for dynamic logos)
    generateFaviconFromCanvas(canvas, size = 32) {
        try {
            // Create a new canvas with the desired size
            const faviconCanvas = document.createElement('canvas');
            faviconCanvas.width = size;
            faviconCanvas.height = size;
            const ctx = faviconCanvas.getContext('2d');
            
            // Draw the original canvas scaled to favicon size
            ctx.drawImage(canvas, 0, 0, size, size);
            
            // Convert to data URL
            const dataURL = faviconCanvas.toDataURL('image/png');
            
            // Update favicon
            this.changeLogo(dataURL);
            
            console.log(`✅ Generated ${size}x${size} favicon from canvas`);
            return dataURL;
        } catch (error) {
            console.error('❌ Error generating favicon from canvas:', error);
            return null;
        }
    }
    
    // Create logo from text (for quick branding)
    createTextLogo(text, options = {}) {
        const {
            size = 64,
            backgroundColor = '#1DB954',
            textColor = '#ffffff',
            fontSize = 32,
            fontFamily = 'Poppins, sans-serif'
        } = options;
        
        try {
            const canvas = document.createElement('canvas');
            canvas.width = size;
            canvas.height = size;
            const ctx = canvas.getContext('2d');
            
            // Background
            ctx.fillStyle = backgroundColor;
            ctx.fillRect(0, 0, size, size);
            
            // Text
            ctx.fillStyle = textColor;
            ctx.font = `bold ${fontSize}px ${fontFamily}`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(text, size / 2, size / 2);
            
            const dataURL = canvas.toDataURL('image/png');
            this.changeLogo(dataURL);
            
            console.log(`✅ Created text logo: "${text}"`);
            return dataURL;
        } catch (error) {
            console.error('❌ Error creating text logo:', error);
            return null;
        }
    }
    
    // Show logo management UI
    showLogoManager() {
        console.log(`
🖼️ LOGO MANAGER
===============

Current logo: ${this.currentLogo}

Commands:
---------
logoManager.changeLogo('/images/your-logo.png')  // Change logo
logoManager.createTextLogo('TH')                 // Create text logo
logoManager.resetToDefault()                     // Reset to default
logoManager.loadCustomLogo()                     // Load saved logo

File Upload:
-----------
1. Add your logo to /images/ folder
2. Use changeLogo() with the path
3. Recommended sizes: 16x16, 32x32, 64x64px

Quick Text Logo:
---------------
logoManager.createTextLogo('YL', {
    backgroundColor: '#ff6b6b',
    textColor: '#ffffff',
    size: 64
})
        `);
    }
}

// Create global logo manager
window.logoManager = new LogoManager();

// Auto-load custom logo on page load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        window.logoManager.loadCustomLogo();
    }, 1000);
});

// Export functions for easy access
window.changeLogo = (path) => window.logoManager.changeLogo(path);
window.createTextLogo = (text, options) => window.logoManager.createTextLogo(text, options);
window.showLogoManager = () => window.logoManager.showLogoManager();
