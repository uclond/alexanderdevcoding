import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd(), "out");
const PREFIX = "/alexanderdevcoding";
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".svg": "image/svg+xml", ".json": "application/json", ".txt": "text/plain", ".ico": "image/x-icon" };

http
  .createServer((req, res) => {
    let urlPath = decodeURIComponent(req.url.split("?")[0]);
    if (!urlPath.startsWith(PREFIX)) {
      res.writeHead(404);
      res.end("Not found (missing basePath prefix)");
      return;
    }
    urlPath = urlPath.slice(PREFIX.length) || "/";
    let filePath = path.join(ROOT, urlPath);
    if (urlPath.endsWith("/")) filePath = path.join(filePath, "index.html");
    if (!fs.existsSync(filePath)) {
      const withHtml = filePath + ".html";
      filePath = fs.existsSync(withHtml) ? withHtml : path.join(ROOT, "404.html");
    }
    const ext = path.extname(filePath);
    res.writeHead(fs.existsSync(filePath) ? 200 : 404, { "Content-Type": MIME[ext] || "application/octet-stream" });
    fs.createReadStream(filePath).pipe(res);
  })
  .listen(4650, () => console.log("serving out/ at http://localhost:4650" + PREFIX + "/"));
