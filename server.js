const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = Number(process.env.PORT) || 16723;
const HOST = "0.0.0.0";
const indexPath = path.join(__dirname, "index.html");

const server = http.createServer((req, res) => {
  fs.readFile(indexPath, (error, html) => {
    if (error) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Unable to load redirect page.");
    }

    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store"
    });
    res.end(html);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Redirect server listening on http://${HOST}:${PORT}`);
});
