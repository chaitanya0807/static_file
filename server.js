const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

http.createServer((req, res) => {
  console.log(`Request for ${req.url} received.`);
  let filePath;
  let contentType = "text/html";

  switch (req.url) {
    case "/":
      filePath = path.join(__dirname, "public", "index.html");
      contentType = "text/html";
      break;

    case "/style.css":
      filePath = path.join(__dirname, "public", "style.css");
      contentType = "text/css";
      break;

    case "/script.js":
      filePath = path.join(__dirname, "public", "script.js");
      contentType = "application/javascript";
      break;

    case "/about":
      filePath = path.join(__dirname, "public", "about.html");
      contentType = "text/html";
      break;

    case "/png":
        filePath= path.join(__dirname,"public","logo.png");
        contentType="image/png";
        break;

    default:
      filePath = path.join(__dirname, "public", "404.html");
      contentType = "text/html";
      break;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Internal Server Error");
    } else {
      res.writeHead(200, { "Content-Type": contentType });
      res.end(data);
    }
  });

}).listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
