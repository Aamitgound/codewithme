const { buffer } = require("stream/consumers");

const sumRequestHndler = (req, res) => {
  console.log("in sum request", req.url);
  const body = [];
  req.on('data', chunk =>body.push(chunk));
  req.on('end', () => {
    const bodyStr = Buffer.concat(body).toString();
    const params = new URLSearchParams(bodyStr);
    const bodyObj = Object.fromEntries(params);
    const result = Number(bodyObj.first) + Number(bodyObj.second);
    console.log(bodyObj);
    res.setHeader('Content-type', 'text/html');
    res.write(`<html>
    <head><title>Complete coding</title></head>
    <body>
    <h1>your sum is ${result}</h1>
    </body>
    </html>`);
  return res.end();
  });
}


exports.sumRequestHndler = sumRequestHndler;