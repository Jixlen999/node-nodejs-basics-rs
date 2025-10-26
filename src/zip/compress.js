import { createReadStream, createWriteStream } from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { pipeline } from "node:stream/promises";

const compress = async () => {
  const filePath = path.resolve(
    import.meta.dirname,
    "files",
    "fileToCompress.txt"
  );
  const archivePath = path.resolve(import.meta.dirname, "files", "archive.gz");

  const readStream = createReadStream(filePath);
  const writeStream = createWriteStream(archivePath);

  await pipeline(readStream, zlib.createGzip(), writeStream);
};

await compress();
