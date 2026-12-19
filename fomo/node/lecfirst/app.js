const http = require('http');

const server = http.createServer((req, res) => {
  console.log(req.url, req.method, req.headers);
  if (req.url === '/t') {
    
    res.setHeader('Content-type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Complete coding</title></head>');
    res.write('<body><h1>Complete coding</h1></body>');
    res.write('</html>');
    return res.end();
  }
  else {
    res.write('<html>');
    res.write('<head><title>Complete coding</title></head>');
    res.write('<body><h1>welcome</h1></body>');
    res.write('</html>');
    res.end();
  }
});

const port = 3001;
server.listen(port, () => {
  console.log(`server running on address http://localhost:${port} `);
});