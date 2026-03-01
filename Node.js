const http = require('http');
const fs = require('fs');
const url = require('url');

http.createServer((req, res) => {
    let requestUrl = url.parse(req.url);

    switch (requestUrl.pathname) {
        case '/index':
            res.write(fs.readFileSync('index.html'));
            res.write(fs.readFileSync('style.css'));
            break;
        case '/page':
            res.write(fs.readFileSync('page.html'));
            res.write(fs.readFileSync('style.css'));
            break;
        default:
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.write('404 Not Found');
    }
    res.end();
}).listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});