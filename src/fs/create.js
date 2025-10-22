import { promises as fsPromises } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const create = async () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const filePath = path.join(__dirname, "files", "fresh.txt");
  const fileContent = "I am fresh and young";

  try {
    await fsPromises.access(filePath);
    new Error("FS operation failed");
  } catch {
    await fsPromises.writeFile(filePath, fileContent);
  }
};

await create();
