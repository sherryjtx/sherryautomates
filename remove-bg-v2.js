import { Jimp } from "jimp";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function removeBackground() {
    const inputPath = path.join(__dirname, "public", "logo.jpg");
    const outputPath = path.join(__dirname, "public", "logo-transparent.png");

    try {
        const image = await Jimp.read(inputPath);

        // Very aggressive dark pixel removal (handles compression artifacts)
        image.scan((x, y, idx) => {
            const red = image.bitmap.data[idx + 0];
            const green = image.bitmap.data[idx + 1];
            const blue = image.bitmap.data[idx + 2];

            // If the pixel is mostly dark (gray/black), nuke it
            if (red < 70 && green < 70 && blue < 70) {
                image.bitmap.data[idx + 3] = 0; // Transparent
            }
        });

        // Autocrop the image to remove all the new transparent padding
        // so the logo itself fills the entire image dimensions.
        image.autocrop({ tolerance: 0.1 });

        await image.write(outputPath);
        console.log("Successfully created perfectly cropped transparent logo at:", outputPath);
    } catch (err) {
        console.error("Error processing image:", err);
    }
}

removeBackground();
