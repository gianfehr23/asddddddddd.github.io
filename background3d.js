// 3D Background Animation for Start Screen
class Background3D {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.objects = [];
        this.particles = [];
        this.isInitialized = false;
        this.animationId = null;
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        
        this.init();
    }
    
    init() {
        // Create scene
        this.scene = new THREE.Scene();
        
        // Create camera
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.z = 5;
        
        // Create renderer
        this.renderer = new THREE.WebGLRenderer({ 
            alpha: true, 
            antialias: true 
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setClearColor(0x000000, 0); // Transparent background
        
        // Add renderer to DOM
        const canvas = this.renderer.domElement;
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.zIndex = '1';
        canvas.style.pointerEvents = 'none';
        canvas.id = 'background3d-canvas';
        
        document.body.appendChild(canvas);
        
        // Create invisible overlay for 3D clicks
        this.clickOverlay = document.createElement('div');
        this.clickOverlay.style.position = 'fixed';
        this.clickOverlay.style.top = '0';
        this.clickOverlay.style.left = '0';
        this.clickOverlay.style.width = '100%';
        this.clickOverlay.style.height = '100%';
        this.clickOverlay.style.zIndex = '2';
        this.clickOverlay.style.pointerEvents = 'auto';
        this.clickOverlay.style.background = 'transparent';
        this.clickOverlay.id = 'background3d-overlay';
        
        document.body.appendChild(this.clickOverlay);
        
        // Create 3D objects
        this.createMusicalNotes();
        this.createYouTubePlaques();
        
        // Add lighting
        this.addLighting();
        
        // Add click interaction
        this.addClickInteraction();
        
        // Start animation
        this.animate();
        
        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize());
        
        this.isInitialized = true;
    }
    
    createMusicalNotes() {
        // Create musical notes with green glow
        for (let i = 0; i < 12; i++) {
            const noteGroup = new THREE.Group();
            
            // Create note head (ellipse)
            const headGeometry = new THREE.SphereGeometry(0.15, 16, 12);
            headGeometry.scale(1.2, 1, 0.8); // Make it more elliptical
            const headMaterial = new THREE.MeshPhongMaterial({
                color: 0x1DB954,
                emissive: 0x0a4d23,
                shininess: 100,
                transparent: true,
                opacity: 0.9
            });
            const noteHead = new THREE.Mesh(headGeometry, headMaterial);
            
            // Create note stem
            const stemGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.6, 8);
            const stemMaterial = new THREE.MeshPhongMaterial({
                color: 0x1DB954,
                emissive: 0x0a4d23,
                transparent: true,
                opacity: 0.9
            });
            const noteStem = new THREE.Mesh(stemGeometry, stemMaterial);
            noteStem.position.set(0.12, 0.3, 0);
            
            // Create note flag (curved)
            const flagGeometry = new THREE.PlaneGeometry(0.2, 0.3);
            const flagMaterial = new THREE.MeshPhongMaterial({
                color: 0x1DB954,
                emissive: 0x0a4d23,
                transparent: true,
                opacity: 0.8,
                side: THREE.DoubleSide
            });
            const noteFlag = new THREE.Mesh(flagGeometry, flagMaterial);
            noteFlag.position.set(0.22, 0.45, 0);
            noteFlag.rotation.z = 0.3;
            
            // Add glow effect
            const glowGeometry = new THREE.SphereGeometry(0.4, 16, 16);
            const glowMaterial = new THREE.MeshBasicMaterial({
                color: 0x1DB954,
                transparent: true,
                opacity: 0.1
            });
            const glow = new THREE.Mesh(glowGeometry, glowMaterial);
            
            noteGroup.add(noteHead);
            noteGroup.add(noteStem);
            noteGroup.add(noteFlag);
            noteGroup.add(glow);
            
            // Random position
            noteGroup.position.x = (Math.random() - 0.5) * 25;
            noteGroup.position.y = (Math.random() - 0.5) * 18;
            noteGroup.position.z = (Math.random() - 0.5) * 12;
            
            // Random rotation
            noteGroup.rotation.x = Math.random() * Math.PI;
            noteGroup.rotation.y = Math.random() * Math.PI;
            noteGroup.rotation.z = Math.random() * Math.PI;
            
            // Animation data
            noteGroup.userData = {
                rotationSpeed: {
                    x: (Math.random() - 0.5) * 0.015,
                    y: (Math.random() - 0.5) * 0.015,
                    z: (Math.random() - 0.5) * 0.015
                },
                floatSpeed: Math.random() * 0.008 + 0.004,
                floatOffset: Math.random() * Math.PI * 2,
                pulseSpeed: Math.random() * 0.02 + 0.01,
                type: 'spotify',
                originalScale: 1,
                clickable: true
            };
            
            this.scene.add(noteGroup);
            this.objects.push(noteGroup);
        }
    }
    
    createYouTubePlaques() {
        // Create YouTube play button plaques
        for (let i = 0; i < 10; i++) {
            const plaqueGroup = new THREE.Group();
            
            // Create main plaque (rounded rectangle)
            const plaqueGeometry = new THREE.BoxGeometry(0.6, 0.4, 0.08);
            // Round the edges
            plaqueGeometry.parameters = { width: 0.6, height: 0.4, depth: 0.08 };
            
            const plaqueMaterial = new THREE.MeshPhongMaterial({
                color: 0xFF0000,
                emissive: 0x4d0000,
                shininess: 150,
                transparent: true,
                opacity: 0.9
            });
            const plaque = new THREE.Mesh(plaqueGeometry, plaqueMaterial);
            
            // Create play button triangle
            const triangleGeometry = new THREE.ConeGeometry(0.08, 0.15, 3);
            triangleGeometry.rotateZ(-Math.PI / 2); // Point to the right
            const triangleMaterial = new THREE.MeshPhongMaterial({
                color: 0xFFFFFF,
                emissive: 0x333333,
                transparent: true,
                opacity: 0.95
            });
            const playButton = new THREE.Mesh(triangleGeometry, triangleMaterial);
            playButton.position.set(0.02, 0, 0.05);
            
            // Create border glow
            const borderGeometry = new THREE.BoxGeometry(0.65, 0.45, 0.1);
            const borderMaterial = new THREE.MeshBasicMaterial({
                color: 0xFF0000,
                transparent: true,
                opacity: 0.3
            });
            const border = new THREE.Mesh(borderGeometry, borderMaterial);
            
            // Create outer glow
            const glowGeometry = new THREE.BoxGeometry(0.8, 0.6, 0.2);
            const glowMaterial = new THREE.MeshBasicMaterial({
                color: 0xFF0000,
                transparent: true,
                opacity: 0.1
            });
            const glow = new THREE.Mesh(glowGeometry, glowMaterial);
            
            plaqueGroup.add(plaque);
            plaqueGroup.add(playButton);
            plaqueGroup.add(border);
            plaqueGroup.add(glow);
            
            // Random position
            plaqueGroup.position.x = (Math.random() - 0.5) * 25;
            plaqueGroup.position.y = (Math.random() - 0.5) * 18;
            plaqueGroup.position.z = (Math.random() - 0.5) * 12;
            
            // Random rotation
            plaqueGroup.rotation.x = Math.random() * Math.PI;
            plaqueGroup.rotation.y = Math.random() * Math.PI;
            plaqueGroup.rotation.z = Math.random() * Math.PI;
            
            // Animation data
            plaqueGroup.userData = {
                rotationSpeed: {
                    x: (Math.random() - 0.5) * 0.02,
                    y: (Math.random() - 0.5) * 0.02,
                    z: (Math.random() - 0.5) * 0.02
                },
                floatSpeed: Math.random() * 0.01 + 0.006,
                floatOffset: Math.random() * Math.PI * 2,
                pulseSpeed: Math.random() * 0.025 + 0.015,
                type: 'youtube',
                originalScale: 1,
                clickable: true
            };
            
            this.scene.add(plaqueGroup);
            this.objects.push(plaqueGroup);
        }
    }
    
    addLighting() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambientLight);
        
        // Directional light
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 5, 5);
        this.scene.add(directionalLight);
        
        // Point lights for extra glow
        const spotifyLight = new THREE.PointLight(0x1DB954, 1, 10);
        spotifyLight.position.set(-5, 3, 2);
        this.scene.add(spotifyLight);
        
        const youtubeLight = new THREE.PointLight(0xFF0000, 1, 10);
        youtubeLight.position.set(5, -3, 2);
        this.scene.add(youtubeLight);
    }
    
    addClickInteraction() {
        this.clickOverlay.addEventListener('click', (event) => {
            // Calculate mouse position in normalized device coordinates
            const rect = this.clickOverlay.getBoundingClientRect();
            this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
            
            // Update the picking ray with the camera and mouse position
            this.raycaster.setFromCamera(this.mouse, this.camera);
            
            // Calculate objects intersecting the picking ray
            const intersects = this.raycaster.intersectObjects(this.objects, true);
            
            if (intersects.length > 0) {
                const clickedObject = intersects[0].object;
                let parentGroup = clickedObject.parent;
                
                // Find the main group
                while (parentGroup && !parentGroup.userData.clickable) {
                    parentGroup = parentGroup.parent;
                }
                
                if (parentGroup && parentGroup.userData.clickable) {
                    this.explodeObject(parentGroup);
                }
            }
        });
    }
    
    explodeObject(object) {
        // Create explosion effect
        this.createExplosion(object.position, object.userData.type);
        
        // Remove object from scene
        this.scene.remove(object);
        const index = this.objects.indexOf(object);
        if (index > -1) {
            this.objects.splice(index, 1);
        }
        
        // Recreate object after delay
        setTimeout(() => {
            if (object.userData.type === 'spotify') {
                this.createSingleMusicalNote();
            } else {
                this.createSingleYouTubePlaque();
            }
        }, 2000);
    }
    
    createExplosion(position, type) {
        const particleCount = 20;
        const color = type === 'spotify' ? 0x1DB954 : 0xFF0000;
        
        for (let i = 0; i < particleCount; i++) {
            const particleGeometry = new THREE.SphereGeometry(0.02, 8, 8);
            const particleMaterial = new THREE.MeshBasicMaterial({
                color: color,
                transparent: true,
                opacity: 0.8
            });
            const particle = new THREE.Mesh(particleGeometry, particleMaterial);
            
            // Set initial position
            particle.position.copy(position);
            
            // Random velocity
            const velocity = new THREE.Vector3(
                (Math.random() - 0.5) * 0.3,
                (Math.random() - 0.5) * 0.3,
                (Math.random() - 0.5) * 0.3
            );
            
            particle.userData = {
                velocity: velocity,
                life: 1.0,
                decay: 0.02
            };
            
            this.scene.add(particle);
            this.particles.push(particle);
        }
    }
    
    createSingleMusicalNote() {
        const noteGroup = new THREE.Group();
        
        // Create note head (ellipse)
        const headGeometry = new THREE.SphereGeometry(0.15, 16, 12);
        headGeometry.scale(1.2, 1, 0.8);
        const headMaterial = new THREE.MeshPhongMaterial({
            color: 0x1DB954,
            emissive: 0x0a4d23,
            shininess: 100,
            transparent: true,
            opacity: 0.9
        });
        const noteHead = new THREE.Mesh(headGeometry, headMaterial);
        
        // Create note stem
        const stemGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.6, 8);
        const stemMaterial = new THREE.MeshPhongMaterial({
            color: 0x1DB954,
            emissive: 0x0a4d23,
            transparent: true,
            opacity: 0.9
        });
        const noteStem = new THREE.Mesh(stemGeometry, stemMaterial);
        noteStem.position.set(0.12, 0.3, 0);
        
        // Create note flag
        const flagGeometry = new THREE.PlaneGeometry(0.2, 0.3);
        const flagMaterial = new THREE.MeshPhongMaterial({
            color: 0x1DB954,
            emissive: 0x0a4d23,
            transparent: true,
            opacity: 0.8,
            side: THREE.DoubleSide
        });
        const noteFlag = new THREE.Mesh(flagGeometry, flagMaterial);
        noteFlag.position.set(0.22, 0.45, 0);
        noteFlag.rotation.z = 0.3;
        
        // Add glow effect
        const glowGeometry = new THREE.SphereGeometry(0.4, 16, 16);
        const glowMaterial = new THREE.MeshBasicMaterial({
            color: 0x1DB954,
            transparent: true,
            opacity: 0.1
        });
        const glow = new THREE.Mesh(glowGeometry, glowMaterial);
        
        noteGroup.add(noteHead);
        noteGroup.add(noteStem);
        noteGroup.add(noteFlag);
        noteGroup.add(glow);
        
        // Random position
        noteGroup.position.x = (Math.random() - 0.5) * 25;
        noteGroup.position.y = (Math.random() - 0.5) * 18;
        noteGroup.position.z = (Math.random() - 0.5) * 12;
        
        // Random rotation
        noteGroup.rotation.x = Math.random() * Math.PI;
        noteGroup.rotation.y = Math.random() * Math.PI;
        noteGroup.rotation.z = Math.random() * Math.PI;
        
        // Animation data
        noteGroup.userData = {
            rotationSpeed: {
                x: (Math.random() - 0.5) * 0.015,
                y: (Math.random() - 0.5) * 0.015,
                z: (Math.random() - 0.5) * 0.015
            },
            floatSpeed: Math.random() * 0.008 + 0.004,
            floatOffset: Math.random() * Math.PI * 2,
            pulseSpeed: Math.random() * 0.02 + 0.01,
            type: 'spotify',
            originalScale: 1,
            clickable: true
        };
        
        this.scene.add(noteGroup);
        this.objects.push(noteGroup);
    }
    
    createSingleYouTubePlaque() {
        const plaqueGroup = new THREE.Group();
        
        // Create main plaque
        const plaqueGeometry = new THREE.BoxGeometry(0.6, 0.4, 0.08);
        const plaqueMaterial = new THREE.MeshPhongMaterial({
            color: 0xFF0000,
            emissive: 0x4d0000,
            shininess: 150,
            transparent: true,
            opacity: 0.9
        });
        const plaque = new THREE.Mesh(plaqueGeometry, plaqueMaterial);
        
        // Create play button triangle
        const triangleGeometry = new THREE.ConeGeometry(0.08, 0.15, 3);
        triangleGeometry.rotateZ(-Math.PI / 2);
        const triangleMaterial = new THREE.MeshPhongMaterial({
            color: 0xFFFFFF,
            emissive: 0x333333,
            transparent: true,
            opacity: 0.95
        });
        const playButton = new THREE.Mesh(triangleGeometry, triangleMaterial);
        playButton.position.set(0.02, 0, 0.05);
        
        // Create border glow
        const borderGeometry = new THREE.BoxGeometry(0.65, 0.45, 0.1);
        const borderMaterial = new THREE.MeshBasicMaterial({
            color: 0xFF0000,
            transparent: true,
            opacity: 0.3
        });
        const border = new THREE.Mesh(borderGeometry, borderMaterial);
        
        // Create outer glow
        const glowGeometry = new THREE.BoxGeometry(0.8, 0.6, 0.2);
        const glowMaterial = new THREE.MeshBasicMaterial({
            color: 0xFF0000,
            transparent: true,
            opacity: 0.1
        });
        const glow = new THREE.Mesh(glowGeometry, glowMaterial);
        
        plaqueGroup.add(plaque);
        plaqueGroup.add(playButton);
        plaqueGroup.add(border);
        plaqueGroup.add(glow);
        
        // Random position
        plaqueGroup.position.x = (Math.random() - 0.5) * 25;
        plaqueGroup.position.y = (Math.random() - 0.5) * 18;
        plaqueGroup.position.z = (Math.random() - 0.5) * 12;
        
        // Random rotation
        plaqueGroup.rotation.x = Math.random() * Math.PI;
        plaqueGroup.rotation.y = Math.random() * Math.PI;
        plaqueGroup.rotation.z = Math.random() * Math.PI;
        
        // Animation data
        plaqueGroup.userData = {
            rotationSpeed: {
                x: (Math.random() - 0.5) * 0.02,
                y: (Math.random() - 0.5) * 0.02,
                z: (Math.random() - 0.5) * 0.02
            },
            floatSpeed: Math.random() * 0.01 + 0.006,
            floatOffset: Math.random() * Math.PI * 2,
            pulseSpeed: Math.random() * 0.025 + 0.015,
            type: 'youtube',
            originalScale: 1,
            clickable: true
        };
        
        this.scene.add(plaqueGroup);
        this.objects.push(plaqueGroup);
    }
    
    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());
        
        const time = Date.now() * 0.001;
        
        // Animate each object
        this.objects.forEach(obj => {
            // Rotation
            obj.rotation.x += obj.userData.rotationSpeed.x;
            obj.rotation.y += obj.userData.rotationSpeed.y;
            obj.rotation.z += obj.userData.rotationSpeed.z;
            
            // Floating motion
            const floatY = Math.sin(time * obj.userData.floatSpeed + obj.userData.floatOffset) * 0.5;
            obj.position.y += floatY * 0.01;
            
            // Gentle drift
            obj.position.x += Math.sin(time * 0.001 + obj.userData.floatOffset) * 0.002;
            obj.position.z += Math.cos(time * 0.001 + obj.userData.floatOffset) * 0.002;
            
            // Pulsing scale effect
            const pulse = Math.sin(time * obj.userData.pulseSpeed + obj.userData.floatOffset) * 0.1 + 1;
            obj.scale.setScalar(obj.userData.originalScale * pulse);
            
            // Keep objects within bounds
            if (obj.position.x > 15) obj.position.x = -15;
            if (obj.position.x < -15) obj.position.x = 15;
            if (obj.position.y > 10) obj.position.y = -10;
            if (obj.position.y < -10) obj.position.y = 10;
        });
        
        // Animate explosion particles
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const particle = this.particles[i];
            
            // Update position
            particle.position.add(particle.userData.velocity);
            
            // Apply gravity
            particle.userData.velocity.y -= 0.005;
            
            // Fade out
            particle.userData.life -= particle.userData.decay;
            particle.material.opacity = particle.userData.life;
            
            // Remove dead particles
            if (particle.userData.life <= 0) {
                this.scene.remove(particle);
                particle.geometry.dispose();
                particle.material.dispose();
                this.particles.splice(i, 1);
            }
        }
        
        // Rotate camera slightly for dynamic effect
        this.camera.position.x = Math.sin(time * 0.0005) * 0.8;
        this.camera.position.y = Math.cos(time * 0.0003) * 0.5;
        this.camera.lookAt(0, 0, 0);
        
        this.renderer.render(this.scene, this.camera);
    }
    
    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    show() {
        if (this.renderer && this.renderer.domElement) {
            this.renderer.domElement.style.display = 'block';
            if (this.clickOverlay) {
                this.clickOverlay.style.display = 'block';
                // Only enable clicks on start screen
                const startScreen = document.getElementById('start-screen');
                if (startScreen && !startScreen.classList.contains('hidden')) {
                    this.clickOverlay.style.pointerEvents = 'auto';
                } else {
                    this.clickOverlay.style.pointerEvents = 'none';
                }
            }
            if (!this.animationId) {
                this.animate();
            }
        }
    }
    
    hide() {
        if (this.renderer && this.renderer.domElement) {
            this.renderer.domElement.style.display = 'none';
            if (this.clickOverlay) {
                this.clickOverlay.style.display = 'none';
                this.clickOverlay.style.pointerEvents = 'none';
            }
            if (this.animationId) {
                cancelAnimationFrame(this.animationId);
                this.animationId = null;
            }
        }
    }
    
    destroy() {
        this.hide();
        
        if (this.renderer && this.renderer.domElement) {
            document.body.removeChild(this.renderer.domElement);
        }
        
        if (this.clickOverlay) {
            document.body.removeChild(this.clickOverlay);
        }
        
        // Clean up Three.js objects
        this.objects.forEach(obj => {
            if (obj.geometry) obj.geometry.dispose();
            if (obj.material) obj.material.dispose();
        });
        
        // Clean up particles
        this.particles.forEach(particle => {
            if (particle.geometry) particle.geometry.dispose();
            if (particle.material) particle.material.dispose();
        });
        
        if (this.renderer) {
            this.renderer.dispose();
        }
        
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.objects = [];
        this.particles = [];
        this.isInitialized = false;
    }
}

// Initialize 3D background when DOM is loaded
let background3D = null;

function initBackground3D() {
    if (!background3D) {
        background3D = new Background3D();
    }
}

function showBackground3D() {
    if (background3D) {
        background3D.show();
    } else {
        initBackground3D();
    }
}

function hideBackground3D() {
    if (background3D) {
        background3D.hide();
    }
}

// Auto-initialize when script loads
document.addEventListener('DOMContentLoaded', () => {
    // Only show on start screen initially
    const startScreen = document.getElementById('start-screen');
    if (startScreen && !startScreen.classList.contains('hidden')) {
        initBackground3D();
    }
});

// Export for global use
window.Background3D = Background3D;
window.showBackground3D = showBackground3D;
window.hideBackground3D = hideBackground3D;
