const fs = require('fs');
const path = require('path');

// Input & output file paths
const inputFile = path.join(__dirname, 'albums-raw.txt');
const outputFile = path.join(__dirname, 'albums.json');

// Read the file
const raw = fs.readFileSync(inputFile, 'utf8');

// Match each <tr>...</tr> block
const rows = raw.match(/<tr[\s\S]*?<\/tr>/g) || [];

const albums = rows.map(row => {
  // Extract fields with regex
  const album = (row.match(/data-album="([^"]+)"/) || [])[1] || '';
  const artist = (row.match(/data-artist="([^"]+)"/) || [])[1] || '';
  const year = (row.match(/data-release="([^"]+)"/) || [])[1] || '';
  const urlPath = (row.match(/<td><a href="(\/albums\/[^"]+)"/) || [])[1] || '';

  return {
    album: album.trim(),
    artist: artist.trim(),
    year: year.trim(),
    url: urlPath ? `https://1001albumsgenerator.com${urlPath}` : ''
  };
});

fs.writeFileSync(outputFile, JSON.stringify(albums, null, 2), 'utf8');
console.log(`✅ Extracted ${albums.length} albums to ${outputFile}`);