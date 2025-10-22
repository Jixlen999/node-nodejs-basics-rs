import { promises as fsPromises, constants } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const copy = async () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const sourcePath = path.join(__dirname, "files");
  const destPath = path.join(__dirname, "files_copy");

  try {
    await fsPromises.access(sourcePath);
    await fsPromises.cp(sourcePath, destPath, {
      recursive: true,
      force: false,
      errorOnExist: true,
    });
  } catch (err) {
    new Error("FS operation failed");
  }
};

await copy();
