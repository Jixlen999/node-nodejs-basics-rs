import { promises as fsPromises } from "fs";
import path from "path";

const remove = async () => {
  const filePath = path.join(import.meta.dirname, "files", "fileToRemove.txt");

  try {
    await fsPromises.access(filePath);

    await fsPromises.unlink(filePath);
  } catch {
    throw new Error("FS operation failed");
  }
};

await remove();
