#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const srcDir = path.resolve(__dirname, '../src');

const desDir = process.cwd();

function copyRecursive(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  for (const file of fs.readdirSync(src)) {
    const srcPath = path.join(src, file);
    const destPath = path.join(dest, file);

    if (fs.lstatSync(srcPath).isDirectory()) {
      copyRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
      console.log(`Created: ${file}`);
    }
  }
}

copyRecursive(srcDir, desDir);
console.log('Template files copied successfully!');