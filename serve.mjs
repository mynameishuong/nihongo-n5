import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const port = Number(process.argv[2] ?? 5173);
const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".mp3": "audio/mpeg",
};
const pageFiles = /^\/(?:index\.html|exam\.html|css\/[a-z-]+\.css|js\/[a-z-]+\.js|assets\/[\w-]+\.(?:jpg|svg)|assets\/audio\/n5-[a-f0-9]{16}\.mp3)$/;

function audioRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header);
  if (!match || (!match[1] && !match[2])) return null;
  if (!match[1]) {
    const length = Math.min(Number(match[2]), size);
    return length > 0 ? { start: size - length, end: size - 1 } : null;
  }
  const start = Number(match[1]);
  const end = match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  return Number.isSafeInteger(start) && start <= end ? { start, end } : null;
}

if (!Number.isInteger(port) || port < 1024 || port > 65535) {
  console.error("Hãy chọn cổng từ 1024 đến 65535.");
  process.exit(1);
}

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  const path = (request.url ?? "/").split("?", 1)[0];
  const pathname = path === "/" ? "/index.html" : path;
  if (!pageFiles.test(pathname)) {
    response.writeHead(404).end("Not found");
    return;
  }

  const filename = join(root, pathname.slice(1));
  const info = await stat(filename).catch(() => null);
  if (!info?.isFile()) {
    response.writeHead(404).end("Not found");
    return;
  }
  const isAudio = pathname.endsWith(".mp3");
  const range = isAudio && request.headers.range ? audioRange(request.headers.range, info.size) : undefined;
  if (range === null) {
    response.writeHead(416, { "Content-Range": `bytes */${info.size}` }).end();
    return;
  }
  const headers = {
    "Content-Type": contentTypes[pathname.slice(pathname.lastIndexOf("."))],
    "Content-Length": range ? range.end - range.start + 1 : info.size,
    "Cache-Control": "no-cache",
    "X-Content-Type-Options": "nosniff",
  };
  if (isAudio) headers["Accept-Ranges"] = "bytes";
  if (range) headers["Content-Range"] = `bytes ${range.start}-${range.end}/${info.size}`;
  response.writeHead(range ? 206 : 200, headers);
  if (request.method === "HEAD") response.end();
  else {
    const stream = createReadStream(filename, range);
    stream.on("error", () => response.destroy());
    response.on("close", () => stream.destroy());
    stream.pipe(response);
  }
});
server.on("error", (error) => {
  if (error.code === "EADDRINUSE") console.error(`Cổng ${port} đang được dùng. Thử npm start -- 5174.`);
  else console.error(error.message);
  process.exitCode = 1;
});
server.listen(port, "127.0.0.1", () => console.log(`Nihongo N5: http://localhost:${port}`));
