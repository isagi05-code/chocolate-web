// 3D Chocolate Bar Animation with Scroll Interaction
let scene, camera, renderer, chocolateBar;
let controls;
let is3DSupported = false;
let fallbackImage = null;
let scrollY = 0;
let targetRotationY = 0;
let targetRotationX = 0;
let currentRotationY = 0;
let currentRotationX = 0;
let floatOffset = 0;
let customModelLoaded = false;

// Function to load custom 3D model (GLTF/GLB)
function loadCustomModel(modelPath) {
    if (!is3DSupported) return;

    // This would require GLTFLoader - we'll add it if needed
    console.log('Custom model loading would be implemented here with GLTFLoader');
    // Example: const loader = new THREE.GLTFLoader(); loader.load(modelPath, ...);
}

// Function to load custom product image and create 3D from it
function loadCustomProductImage(imagePath) {
    if (!is3DSupported) return;

    const loader = new THREE.TextureLoader();
    loader.load(
        imagePath,
        (texture) => {
            // Replace chocolate bar material with custom texture
            if (chocolateBar && chocolateBar.children[0]) {
                chocolateBar.children[0].material.map = texture;
                chocolateBar.children[0].material.needsUpdate = true;
            }
            customModelLoaded = true;
        },
        undefined,
        (error) => {
            console.error('Error loading custom image:', error);
        }
    );
}

// Check for WebGL support
function checkWebGLSupport() {
    try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        return !!gl;
    } catch (e) {
        return false;
    }
}

// Initialize 3D Scene
function init3D() {
    const container = document.getElementById('chocolate-container');
    if (!container) return;

    // Check WebGL support
    if (!checkWebGLSupport()) {
        console.log('WebGL not supported, using fallback');
        useFallback();
        return;
    }

    // Scene setup
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xF3E9D7); // Aged parchment color

    // Camera setup
    camera = new THREE.PerspectiveCamera(
        50,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    camera.position.set(0, 0, 5);

    // Renderer setup
    renderer = new THREE.WebGLRenderer({ 
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Lighting - warm, vintage lighting
    const ambientLight = new THREE.AmbientLight(0xF3E9D7, 0.6);
    scene.add(ambientLight);

    const directionalLight1 = new THREE.DirectionalLight(0xFFE5B4, 1);
    directionalLight1.position.set(3, 5, 5);
    directionalLight1.castShadow = true;
    directionalLight1.shadow.mapSize.width = 2048;
    directionalLight1.shadow.mapSize.height = 2048;
    directionalLight1.shadow.camera.near = 0.5;
    directionalLight1.shadow.camera.far = 50;
    directionalLight1.shadow.camera.left = -5;
    directionalLight1.shadow.camera.right = 5;
    directionalLight1.shadow.camera.top = 5;
    directionalLight1.shadow.camera.bottom = -5;
    scene.add(directionalLight1);

    const directionalLight2 = new THREE.DirectionalLight(0xC9A469, 0.4);
    directionalLight2.position.set(-3, 2, -3);
    scene.add(directionalLight2);

    const pointLight = new THREE.PointLight(0xFFD700, 0.5, 10);
    pointLight.position.set(0, 3, 3);
    scene.add(pointLight);

    // GLTF Loader
    const loader = new THREE.GLTFLoader();
    loader.load(
        '3dbox.gltf', // Path to your model
        (gltf) => {
            chocolateBar = gltf.scene;

            // Center and scale the model
            const box = new THREE.Box3().setFromObject(chocolateBar);
            const center = box.getCenter(new THREE.Vector3());
            const size = box.getSize(new THREE.Vector3());

            chocolateBar.position.sub(center); // Center the model

            const maxDim = Math.max(size.x, size.y, size.z);
            const scale = 3 / maxDim; // Scale to fit within a 3-unit box
            chocolateBar.scale.set(scale, scale, scale);

            // Make sure model casts and receives shadows
            chocolateBar.traverse((child) => {
                if (child.isMesh) {
                    child.castShadow = true;
                    child.receiveShadow = true;
                }
            });

            scene.add(chocolateBar);
        },
        undefined, // onProgress callback (optional)
        (error) => {
            console.error('An error happened while loading the model:', error);
        }
    );

    // Ground plane for shadows
    const groundGeometry = new THREE.PlaneGeometry(10, 10);
    const groundMaterial = new THREE.MeshStandardMaterial({
        color: 0xF3E9D7,
        roughness: 0.8
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1;
    ground.receiveShadow = true;
    scene.add(ground);

    is3DSupported = true;

    // Handle window resize
    window.addEventListener('resize', onWindowResize);

    // Start animation loop
    animate();
}

// Fallback for devices without WebGL support
function useFallback() {
    const container = document.getElementById('chocolate-container');
    if (!container) return;

    // Create a simple CSS-based fallback
    const fallbackDiv = document.createElement('div');
    fallbackDiv.className = 'chocolate-fallback';
    fallbackDiv.innerHTML = `
        <div class="fallback-chocolate">
            <div class="chocolate-bar"></div>
        </div>
    `;
    container.appendChild(fallbackDiv);

    // Add CSS animation
    const style = document.createElement('style');
    style.textContent = `
        .chocolate-fallback {
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .fallback-chocolate {
            width: 300px;
            height: 300px;
            perspective: 1000px;
        }
        .chocolate-bar {
            width: 200px;
            height: 60px;
            background: linear-gradient(135deg, #4A2C1A, #3A1C0A);
            border-radius: 5px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            transform-style: preserve-3d;
            animation: rotateChocolate 20s infinite linear;
        }
        @keyframes rotateChocolate {
            0% { transform: rotateY(0deg) rotateX(5deg); }
            100% { transform: rotateY(360deg) rotateX(5deg); }
        }
    `;
    document.head.appendChild(style);
}

// Window resize handler
function onWindowResize() {
    if (!is3DSupported || !camera || !renderer) return;

    const container = document.getElementById('chocolate-container');
    if (!container) return;

    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
}

// Scroll handler for rotation
function handleScroll() {
    if (!is3DSupported) return;

    const container = document.getElementById('chocolate-container');
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const containerTop = rect.top;
    const containerHeight = rect.height;
    
    // Calculate scroll progress through the section
    // When section enters viewport, start rotation
    const scrollStart = windowHeight;
    const scrollEnd = -containerHeight;
    const scrollRange = scrollStart - scrollEnd;
    const scrollProgress = Math.max(0, Math.min(1, (scrollStart - containerTop) / scrollRange));

    // Map scroll position to rotation with smooth easing
    // As user scrolls down, chocolate rotates smoothly
    const easedProgress = easeInOutCubic(scrollProgress);
    targetRotationY = easedProgress * Math.PI * 2; // Full rotation
    targetRotationX = Math.sin(easedProgress * Math.PI) * 0.25; // Subtle tilt (reduced for smoother motion)
}

// Smooth easing function
function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// Animation loop
function animate() {
    if (!is3DSupported) return;

    requestAnimationFrame(animate);

    // Smooth interpolation for rotation (buttery smooth)
    const lerpFactor = 0.08; // Slightly slower for smoother motion
    currentRotationY += (targetRotationY - currentRotationY) * lerpFactor;
    currentRotationX += (targetRotationX - currentRotationX) * lerpFactor;

    // Apply rotation to chocolate bar
    if (chocolateBar) {
        chocolateBar.rotation.y = currentRotationY;
        chocolateBar.rotation.x = currentRotationX;

        // Subtle floating motion (2-5px as specified)
        floatOffset += 0.015;
        chocolateBar.position.y = Math.sin(floatOffset) * 0.15; // Approximately 2-5px in 3D space
    }

    // Render scene
    if (renderer && scene && camera) {
        renderer.render(scene, camera);
    }
}

// Intersection Observer for performance optimization
function setupIntersectionObserver() {
    const container = document.getElementById('chocolate-container');
    if (!container) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    // Start animation when visible
                    if (!is3DSupported && !fallbackImage) {
                        init3D();
                    }
                }
            });
        },
        { threshold: 0.1 }
    );

    observer.observe(container);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Initialize 3D scene
    init3D();

    // Set up scroll listener
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    });

    // Initial scroll calculation
    handleScroll();

    // Set up intersection observer
    setupIntersectionObserver();

    // Expose functions for custom model loading
    window.loadCustomChocolateModel = loadCustomModel;
    window.loadCustomChocolateImage = loadCustomProductImage;
});

// Testimonials Carousel
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.testimonial-dots .dot');
    const nextBtn = document.querySelector('.nav-next');
    const prevBtn = document.querySelector('.nav-prev');
    let currentIndex = 0;

    function showTestimonial(index) {
        const newIndex = (index + cards.length) % cards.length;

        // Update cards
        cards.forEach((card, i) => {
            card.classList.remove('active');
            if (i === newIndex) {
                card.classList.add('active');
            }
        });

        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === newIndex);
        });

        currentIndex = newIndex;

        // Update arrow states
        prevBtn.classList.toggle('active', currentIndex !== 0);
        nextBtn.classList.toggle('active', currentIndex !== cards.length - 1);
    }

    nextBtn.addEventListener('click', () => {
        if (currentIndex < cards.length - 1) {
            showTestimonial(currentIndex + 1);
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            showTestimonial(currentIndex - 1);
        }
    });

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            showTestimonial(parseInt(dot.dataset.index));
        });
    });
});

// Smooth scroll behavior for buttons
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Prevent default if it's a navigation button
            if (button.textContent.includes('Heritage')) {
                e.preventDefault();
                const storySection = document.querySelector('.story');
                if (storySection) {
                    storySection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});
