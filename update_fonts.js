const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace('<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />', '<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Syne:wght@500;600;700;800&display=swap" rel="stylesheet" />');
fs.writeFileSync('index.html', html);
