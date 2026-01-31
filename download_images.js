const fs = require('fs');
const https = require('https');
const path = require('path');

const images = [
    { url: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=400&q=80', name: 'jacket.jpg' },
    { url: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&w=400&q=80', name: 'serum.jpg' },
    { url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=400&q=80', name: 'sunscreen.jpg' }
];

const downloadImage = (url, filename) => {
    const filePath = path.join(__dirname, 'client', 'public', 'images', filename);
    const file = fs.createWriteStream(filePath);

    https.get(url, (response) => {
        if (response.statusCode !== 200) {
            console.error(`Failed to download ${filename}: Status Code ${response.statusCode}`);
            response.resume(); // Consume response data to free up memory
            file.close();
            fs.unlink(filePath, () => { });
            return;
        }

        response.pipe(file);
        file.on('finish', () => {
            file.close();
            console.log(`Downloaded ${filename} successfully.`);
        });
    }).on('error', (err) => {
        fs.unlink(filePath, () => { });
        console.error(`Error downloading ${filename}: ${err.message}`);
    });
};

console.log("Starting reliable image download...");
images.forEach(img => downloadImage(img.url, img.name));
