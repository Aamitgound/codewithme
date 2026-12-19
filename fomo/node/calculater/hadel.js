const { sumRequestHndler } = require('./sum')
const requestHandler = (req, res) => {
  console.log(req.url, req.method);
  if (req.url === '/') {
    res.setHeader('Content-type', 'text/html');
    res.write(`<html>
    <head><title>Complete coding</title></head>
    <body>
    <h1>Welcome to calculator</h1>
    <a href="/calculator">go to calculator</a>
    </body>
    </html>`);
    return res.end();
  } else if (req.url.toLowerCase() === '/calculator') {
    res.setHeader('Content-type', 'text/html');
    res.write(`<html>
     <head><title>Complete coding</title></head>
     <body>
     <h1>Calculator</h1>
     <form action='/calculator-result' method="post">
     <input type="text" name="first"  placeholder="Enter your name">
     <input type="text" name="second"  placeholder="Enter your name">
     <input type="submit" value="sum">
     </form>
     </body>
     </html>`);
    return res.end()
  } else if (req.url.toLowerCase() === "/calculator-result" &&
      req.method === "POST") {
    return sumRequestHndler(req, res);
  } else {
    res.setHeader('Content-type', 'text/html');
    res.write(`<html>
    <head><title>Complete coding</title></head>
    <body>
    <h1>404 not found</h1>
    <a href="/">go to home</a>
    </body>
    </html>`);
    return res.end();
  }
}

exports.requestHandler = requestHandler;