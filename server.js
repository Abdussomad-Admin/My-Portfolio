const http = require("http");
const fs = require("fs");
const path = require("path");
const root = __dirname;
const types = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".png":"image/png",".svg":"image/svg+xml"};
http.createServer((req,res)=>{
  const pathname = decodeURIComponent(new URL(req.url,"http://localhost").pathname);
  const file = path.join(root, pathname.replace(/^\/+/,""));
  if (file.startsWith(root) && fs.existsSync(file) && fs.statSync(file).isFile()) {
    res.writeHead(200,{"Content-Type":types[path.extname(file)]||"application/octet-stream"});
    fs.createReadStream(file).pipe(res);
  } else {
    res.writeHead(200,{"Content-Type":types[".html"]});
    fs.createReadStream(path.join(root,"index.html")).pipe(res);
  }
}).listen(4173,()=>console.log("Portfolio running at http://localhost:4173"));