import { createWriteStream } from "node:fs";
import path from "node:path";

const write = async () => {
  const filePath = path.resolve(
    import.meta.dirname,
    "files",
    "fileToWrite.txt"
  );

  const stream = createWriteStream(filePath);

  process.stdin.pipe(stream);
};

await write();
