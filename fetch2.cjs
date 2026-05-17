const https = require('https');

https.get('https://www.google.com/search?q=aanwala+dynamic+pictures&udm=2', {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
  }
}, (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    const matches = data.match(/https:\/\/encrypted-tbn0\.gstatic\.com\/images\?q=[^"'\s]+/ig);
    if (matches && matches.length > 0) {
      console.log("Found:", matches[0]);
    } else {
      console.log('No image found');
    }
  });
});
