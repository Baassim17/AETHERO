const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, 'public', 'images');

function convertDir(dir) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
            convertDir(filePath);
        } else if (file.match(/\.(png|jpg|jpeg)$/i)) {
            const outputBase = file.replace(/\.(png|jpg|jpeg)$/i, '');
            const outputPath = path.join(dir, `${outputBase}.webp`);
            
            try {
                console.log(`Converting ${file} to webp...`);
                execSync(`ffmpeg -i "${filePath}" "${outputPath}" -y`, { stdio: 'ignore' });
                // We keep the original for now until verified, but user said "use it" so we will eventually cleanup
            } catch (err) {
                console.error(`Failed to convert ${file}:`, err.message);
            }
        }
    });
}

if (fs.existsSync(imagesDir)) {
    convertDir(imagesDir);
    console.log('Conversion complete.');
} else {
    console.error('Images directory not found.');
}
