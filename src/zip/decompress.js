import { createReadStream, createWriteStream } from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { pipeline } from "node:stream/promises";

const decompress = async () => {
  const filePath = path.resolve(
    import.meta.dirname,
    "files",
    "fileToCompress.txt"
  );
  const archivePath = path.resolve(import.meta.dirname, "files", "archive.gz");

  const readStream = createReadStream(archivePath);
  const writeStream = createWriteStream(filePath);

  await pipeline(readStream, zlib.createGunzip(), writeStream);
};

await decompress();
