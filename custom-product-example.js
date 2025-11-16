/**
 * Example: How to use your own product image or 3D model
 * 
 * This file shows you how to integrate your own chocolate product
 * into the 3D animation.
 */

// ============================================
// OPTION 1: Use Your Own Product Image
// ============================================
// 
// Step 1: Place your product image in a folder (e.g., 'images/my-chocolate.jpg')
// Step 2: After the page loads, call this function:
//
// Example:
// window.addEventListener('load', () => {
//     loadCustomChocolateImage('images/my-chocolate.jpg');
// });
//
// Or add it directly to script.js after init3D() is called:
// setTimeout(() => {
//     loadCustomChocolateImage('path/to/your/image.jpg');
// }, 1000);

// ============================================
// OPTION 2: Use Your Own 3D Model (GLTF/GLB)
// ============================================
//
// To use a 3D model, you'll need to:
// 1. Add GLTFLoader to your HTML:
//    <script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js"></script>
//
// 2. Update the loadCustomModel function in script.js:
//
// function loadCustomModel(modelPath) {
//     if (!is3DSupported) return;
//     
//     const loader = new THREE.GLTFLoader();
//     loader.load(
//         modelPath,
//         (gltf) => {
//             // Remove old chocolate bar
//             if (chocolateBar) {
//                 scene.remove(chocolateBar);
//             }
//             
//             // Add new model
//             chocolateBar = gltf.scene;
//             chocolateBar.scale.set(2, 2, 2); // Adjust scale as needed
//             scene.add(chocolateBar);
//             customModelLoaded = true;
//         },
//         undefined,
//         (error) => {
//             console.error('Error loading model:', error);
//         }
//     );
// }
//
// 3. Call it after page loads:
// loadCustomModel('models/my-chocolate.glb');

// ============================================
// OPTION 3: Upload Image via File Input
// ============================================
//
// You can also add a file input to let users upload their own images:
//
// HTML:
// <input type="file" id="product-image-upload" accept="image/*">
//
// JavaScript:
// document.getElementById('product-image-upload').addEventListener('change', (e) => {
//     const file = e.target.files[0];
//     if (file) {
//         const reader = new FileReader();
//         reader.onload = (event) => {
//             const imageUrl = event.target.result;
//             loadCustomChocolateImage(imageUrl);
//         };
//         reader.readAsDataURL(file);
//     }
// });

