const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3000;
const root = __dirname;

const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf'
};

http.createServer(function (request, response) {
    let filePath = path.join(root, request.url);
    if (filePath.endsWith(path.sep) || filePath.endsWith('/')) {
        filePath = path.join(filePath, 'index.html');
    }

    // Remove query params check
    const q = filePath.indexOf('?');
    if (q !== -1) {
        filePath = filePath.substring(0, q);
    }

    const extname = String(path.extname(filePath)).toLowerCase();
    const contentType = mimeTypes[extname] || 'application/octet-stream';

    fs.readFile(filePath, function (error, content) {
        if (error) {
            if (error.code == 'ENOENT') {
                // Try resolving extensionless paths to .html
                fs.readFile(filePath + '.html', function (err2, content2) {
                    if (err2) {
                        response.writeHead(404);
                        response.end('404 Not Found');
                    } else {
                        response.writeHead(200, { 'Content-Type': 'text/html' });
                        response.end(content2, 'utf-8');
                    }
                });
            } else {
                response.writeHead(500);
                response.end('Error: ' + error.code + '\n');
            }
        } else {
            response.writeHead(200, { 'Content-Type': contentType });
            response.end(content, 'utf-8');
        }
    });

}).listen(port);
console.log(`Server running at http://127.0.0.1:${port}/`);
