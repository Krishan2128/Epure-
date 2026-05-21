const https = require('https');

https.get('https://drive.google.com/uc?export=download&id=1aoSYt6au_m226i3b6Sxh17sqw7XqeZeS', (res) => {
  console.log('Status code:', res.statusCode);
  console.log('Headers:', res.headers);
});
