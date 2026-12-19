const http = require('http');
const fs = require('fs');
const { json } = require('stream/consumers');

const server = http.createServer((req, res) => {
  console.log(req.url, req.method, req.headers);
  if (req.url === '/') {
    
    res.setHeader('Content-type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Complete coding</title></head>');
    res.write('<body><h1>Enter your deatails</h1></body>');
    res.write('<form action="sumbit-details" method="get">');
    res.write('<input type="text" name="username" placeholder="Enter your name">');
    res.write('<lable for="male">Male</lable>');
    res.write('<input type="radio" id="male" name="gender" value="male">');
    res.write('<lable for="female">Female</lable>');
    res.write('<input type="radio" id="female" name="gender" value="female">');
    res.write('<input type="submit" value="submit">');
    res.write('</form>');
    res.write('</html>');
    return res.end();
  }
  else if (req.url.toLowerCase() === "/submit-details" && req.method == POST) {
    req.on("data", (chunk) => {
      console.log(chunk);
      body.push(chunk);
    });
    req.on('end', () => {
      const fullBody = Buffer.concat(body).toString();
      console.log(fullBody);
      const params = new URLSearchParams(fullBody);
      const jsonObject = {};
      for (const [key, value] of params.entries()) {
        jsonObject[key] = value;
      }
      console, log(jsonObject);
    fs.writeFileSync('form.text', json.stringify());
    });
    res.statusCode = 302
    res.setHeader('location','/t')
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