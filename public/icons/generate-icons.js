// Simple icon generator script
const fs = require('fs');
const path = require('path');

// Create a simple SVG content for different sizes
const createSVG = (size) => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0f172a;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#1e293b;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" fill="url(#grad1)" rx="${size * 0.15}"/>
  <text x="${size/2}" y="${size * 0.65}" font-family="Arial, sans-serif" font-size="${size * 0.35}" font-weight="bold" text-anchor="middle" fill="white">QC</text>
  <circle cx="${size/2}" cy="${size * 0.35}" r="${size * 0.12}" fill="none" stroke="white" stroke-width="${size * 0.02}"/>
  <path d="M ${size/2} ${size * 0.23} L ${size/2} ${size * 0.47} M ${size * 0.41} ${size * 0.35} L ${size * 0.59} ${size * 0.35}" stroke="white" stroke-width="${size * 0.02}" stroke-linecap="round"/>
</svg>`;

const sizes = [16, 32, 72, 96, 128, 144, 152, 192, 384, 512];

sizes.forEach(size => {
  const svgContent = createSVG(size);
  fs.writeFileSync(path.join(__dirname, `icon-${size}x${size}.svg`), svgContent);
  console.log(`Created icon-${size}x${size}.svg`);
});

console.log('All icons generated!');
