import { promises as fsPromises } from "fs";
import path from "path";

const list = async () => {
  const dirName = path.join(import.meta.dirname, "files");

  try {
    await fsPromises.access(dirName);

    const files = await fsPromises.readdir(dirName);
    files.forEach((file) => console.log(file));
  } catch (error) {
    throw new Error("FS operation failed");
  }
};

await list();
