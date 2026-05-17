const https = require('https');

https.get('https://www.google.com/search?tbnid=gUXzgjo1IrhrSM&tbnh=0&tbnw=0&client=ms-android-vivo-terr1-rso2&hs=gXEV&sca_esv=f9c273c5cb66282b&cs=0&sxsrf=ANbL-n4YLKJ8nYQ2mn8rkfo7M0Af4eh3gw:1778936110995&udm=2&tbs=rimg:CYFF84I6NSK4YXZmhgwqIKuP4AIA&q=aanwala+dynamic+pictures&sa=X&ved=2ahUKEwjDh-O37b2UAxXsSGcHHd1rOIoQuIIBegQIGBAA&biw=392&bih=759&dpr=2.75', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    // try to find first http image link
    const matches = data.match(/https:\/\/[^"'\s]+?\.(?:jpg|jpeg|png)/i);
    console.log(matches ? matches[0] : 'No image found');
  });
});
