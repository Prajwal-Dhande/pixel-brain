const pixelBrain = require('./index.js');

console.log("🚀 Booting up Pixel-Brain...\n");

// Yahan 'input.jpg' ko hatakar apni nayi image ka naam daal diya
const myImage = 'ironman.jpg'; // <-- BAS YAHAN NAAM CHANGE KARNA HAI

// 1. Test Compression
pixelBrain.smartCompress(myImage, 'output.webp', 60)
    .then(() => console.log('Compression Test: Passed! 📦'))
    .catch(err => console.error('Compression Failed:', err));

// 2. Test Edge Extraction
pixelBrain.extractEdges(myImage, 'edges-output.jpg')
    .then(() => console.log('Edge Extraction Test: Passed! 👁️'))
    .catch(err => console.error('Edge Extraction Failed:', err));

// 3. Test Smart Crop
pixelBrain.smartCrop(myImage, 'smart-crop-output.jpg', 500, 500)
    .then(() => console.log('Smart Crop Test: Passed! 🎯'))
    .catch(err => console.error('Smart Crop Failed:', err));