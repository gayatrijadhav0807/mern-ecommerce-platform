const fs = require('fs');
try {
    const content = fs.readFileSync('startup.log', 'utf16le');
    fs.writeFileSync('startup_utf8.log', content, 'utf8');
    console.log('Conversion successful');
} catch (err) {
    console.error(err);
}
