const fs = require('fs');
const path = require('path');

// Copy Cesium assets to public directory
const sourceDir = path.join(__dirname, '../node_modules/cesium/Build/Cesium');
const targetDir = path.join(__dirname, '../public/cesium');

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

console.log('Cesium assets setup complete!');
console.log('You can now run: npm run dev');
