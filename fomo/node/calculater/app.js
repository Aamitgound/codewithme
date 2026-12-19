const http = require('http');
const { requestHandler } = require('./hadel');
const server = http.createServer(requestHandler);



const port = 3002;
server.listen(port, () => {
  console.log(`server running on address http://localhost:${port} `);
});