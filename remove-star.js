import { Jimp } from "jimp";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function formatLogo() {
    const inputPath = path.join(__dirname, "public", "logo.jpg");
    const outputPath = path.join(__dirname, "public", "logo-transparent.png");

    try {
        const image = await Jimp.read(inputPath);

        // 1. Remove background pixels
        image.scan((x, y, idx) => {
            const r = image.bitmap.data[idx + 0];
            const g = image.bitmap.data[idx + 1];
            const b = image.bitmap.data[idx + 2];

            if (r < 70 && g < 70 && b < 70) {
                image.bitmap.data[idx + 3] = 0; // Transparent
            }
        });

        // 2. Crop out the Gemini Star
        // The spark icon extends to the far right, and slightly downwards.
        // We will crop 5% off the right width, and 25% off the bottom height to absolutely chop it off.
        image.crop({
            x: 0,
            y: 0,
            w: Math.floor(image.bitmap.width * 0.95),
            h: Math.floor(image.bitmap.height * 0.75)
        });

        // 3. Autocrop
        image.autocrop({ tolerance: 0.05 });

        await image.write(outputPath);
        console.log("Successfully removed Gemini star and saved transparent logo.");
    } catch (err) {
        console.error("Error processing image:", err);
    }
}

formatLogo();
