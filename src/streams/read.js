import { createReadStream } from "node:fs";
import path from "node:path";

const read = async () => {
  const filePath = path.resolve(import.meta.dirname, "files", "fileToRead.txt");
  const stream = createReadStream(filePath);

  stream.pipe(process.stdout);
};

await read();
