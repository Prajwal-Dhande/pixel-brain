const sharp = require('sharp');
const smartcrop = require('smartcrop-sharp'); // Naya AI Crop Engine

/**
 * Smartly compresses an image to reduce file size while maintaining quality.
 * @param {string} inputPath - The path to the original image.
 * @param {string} outputPath - The path where the compressed image will be saved.
 * @param {number} quality - Quality of the output image (1-100), default is 80.
 * @returns {Promise<object>} - Returns info about the compressed image.
 */
async function smartCompress(inputPath, outputPath, quality = 80) {
    try {
        const info = await sharp(inputPath)
            .webp({ quality: quality }) 
            .toFile(outputPath);
        
        console.log(`✅ Success! Image compressed and saved at: ${outputPath}`);
        return info;
    } catch (error) {
        console.error(`❌ Error compressing image:`, error.message);
        throw error;
    }
}

/**
 * Applies an edge detection filter (Convolution Matrix) to highlight structural outlines.
 * This is the foundation for advanced computer vision tasks.
 * @param {string} inputPath - The path to the original image.
 * @param {string} outputPath - The path to save the edge-detected image.
 * @returns {Promise<object>} - Returns info about the processed image.
 */
async function extractEdges(inputPath, outputPath) {
    try {
        // A standard 3x3 edge detection kernel (Laplacian operator)
        const edgeKernel = {
            width: 3,
            height: 3,
            kernel: [
                -1, -1, -1,
                -1,  8, -1,
                -1, -1, -1
            ]
        };

        const info = await sharp(inputPath)
            .greyscale() 
            .convolve(edgeKernel) 
            .toFile(outputPath);
        
        console.log(`✅ Success! Edges extracted and saved at: ${outputPath}`);
        return info;
    } catch (error) {
        console.error(`❌ Error extracting edges:`, error.message);
        throw error;
    }
}

/**
 * Advanced AI-based cropping focusing on faces and salient regions.
 * @param {string} inputPath - The path to the original image.
 * @param {string} outputPath - The path to save the cropped image.
 * @param {number} width - Target width in pixels.
 * @param {number} height - Target height in pixels.
 * @returns {Promise<object>} - Returns info about the processed image.
 */
async function smartCrop(inputPath, outputPath, width, height) {
    try {
        // Phase 1: AI engine scans the image to find the most important part (like a face)
        const result = await smartcrop.crop(inputPath, { width: width, height: height });
        const topCrop = result.topCrop;

        // Phase 2: Sharp uses those precise coordinates to cut the image perfectly
        const info = await sharp(inputPath)
            .extract({
                width: topCrop.width,
                height: topCrop.height,
                left: topCrop.x,
                top: topCrop.y
            })
            .resize(width, height) // Ensure strict target dimensions
            .toFile(outputPath);
        
        console.log(`✅ Success! Image smartly cropped and saved at: ${outputPath}`);
        return info;
    } catch (error) {
        console.error(`❌ Error smartly cropping image:`, error.message);
        throw error;
    }
}

// Export all functions so they can be used outside
module.exports = {
    smartCompress,
    extractEdges,
    smartCrop
};