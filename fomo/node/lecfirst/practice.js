const http = require("http");
const fs = require("fs");
const { buffer } = require("stream/consumers");

const server = http.createServer((req, res) => {
  console.log(req.url, req.method, req.headers);
  if (req.url === "/t") {
    res.setHeader("Content-type", "text/html");
    res.write(`<!DOCTYPE html>
    <html lang="en">
    <head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>Document</title>
    </head>
    <body>
        <nav>
          	<ul>
          		<li><a href="/home">Home</a></li>
          		<li><a href="/men">Men</a></li>
          		<li><a href="/women">Women</a></li>
          		<li><a href="/kid">Kids</a></li>
          		<li><a href="/caed">card</a></li>
          	</ul>
        </nav>
    </body>
    </html>`);

    return res.end();
  } else if (
    req.url.toLowerCase() === "/submit-details" &&
    req.method == POST
  ) {
    req.on("data", (chunk) => {
      console.log(chunk);
      body.push(chunk);
    });
    req.on('end', () => {
      const fullBody = Buffer.concat(body).toString();
      console.log(fullBody);
    });
    fs.writeFileSync("form.text", "amit");
    res.statusCode = 302;
    res.setHeader("location", "/");
  } else {
    res.write("<html>");
    res.write("<head><title>Complete coding</title></head>");
    res.write("<body><h1>welcome</h1></body>");
    res.write("</html>");
    res.end();
  }
});

const port = 3001;
server.listen(port, () => {
  console.log(`server running on address http://localhost:${port} `);
});
