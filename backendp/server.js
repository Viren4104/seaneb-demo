require('dotenv').config();
const http = require('http');
const app = require('./app'); // This imports your app.js configuration

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});