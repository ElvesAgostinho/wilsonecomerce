const { Jimp } = require("jimp");
const path = require("path");

async function main() {
  try {
    const inputPath = path.join(__dirname, "public", "assets", "logo-3adm.png");
    const outputPath = path.join(__dirname, "public", "assets", "favicon-3adm.png");

    console.log("Reading image...");
    const image = await Jimp.read(inputPath);
    
    console.log("Autocropping image...");
    image.autocrop({ tolerance: 0.05, cropOnlyFrames: false });
    
    console.log("Resizing to a square (contain/cover) or just leaving it cropped?");
    // If we just autocrop it, it might still be a rectangle. Favicons should ideally be square.
    // We can contain it in a square.
    const width = image.bitmap.width;
    const height = image.bitmap.height;
    const size = Math.max(width, height);
    
    console.log(`Original cropped size: ${width}x${height}. Making square of size ${size}x${size}`);
    
    // image.contain(size, size);
    
    console.log("Saving image...");
    image.write(outputPath, (err) => {
      if (err) console.log("WRITE ERROR:", err.message);
      else console.log("Done!");
    });
  } catch (err) {
    console.log("Error processing image:", err && err.message ? err.message : "Unknown error");
  }
}

main();
