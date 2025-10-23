import { promises as fsPromises } from "fs";
import path from "path";

const read = async () => {
  const filePath = path.join(import.meta.dirname, "files", "fileToRead.txt");

  try {
    await fsPromises.access(filePath);

    const content = await fsPromises.readFile(filePath, { encoding: "utf8" });
    console.log(content);
  } catch {
    throw new Error("FS operation failed");
  }
};

await read();
