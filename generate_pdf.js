const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

// 1. Start HTTP Server to host the HTML file locally
const server = http.createServer((req, res) => {
    if (req.url === '/' || req.url === '/backend_explanation.html') {
        const filePath = path.join(__dirname, 'backend_explanation.html');
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500, {'Content-Type': 'text/plain'});
                res.end('Error loading file');
            } else {
                res.writeHead(200, {'Content-Type': 'text/html'});
                res.end(data);
            }
        });
    } else {
        res.writeHead(404, {'Content-Type': 'text/plain'});
        res.end('Not Found');
    }
});

server.listen(9876, () => {
    console.log('Temporary server listening on port 9876');
    
    // 2. Invoke Edge PDF printing
    const edgePath = '"C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"';
    const pdfPath = '"d:\\StudentHub\\StudentHub_Backend_Explanation.pdf"';
    const url = 'http://localhost:9876/backend_explanation.html';
    const command = `${edgePath} --headless=new --disable-gpu --no-sandbox --print-to-pdf-no-header --print-to-pdf=${pdfPath} "${url}"`;
    
    console.log('Executing command:', command);
    
    exec(command, (error, stdout, stderr) => {
        if (error) {
            console.error('Execution error:', error);
        }
        if (stdout) console.log('Stdout:', stdout);
        if (stderr) console.error('Stderr:', stderr);
        
        console.log('Closing server...');
        server.close(() => {
            console.log('Server closed. Checking output file...');
            const finalPdfPath = "d:\\StudentHub\\StudentHub_Backend_Explanation.pdf";
            if (fs.existsSync(finalPdfPath)) {
                const stats = fs.statSync(finalPdfPath);
                console.log(`PDF generated successfully! Size: ${stats.size} bytes`);
                process.exit(0);
            } else {
                console.error('PDF file not found after generation.');
                process.exit(1);
            }
        });
    });
});
