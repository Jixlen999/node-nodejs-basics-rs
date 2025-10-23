import { promises as fsPromises } from "fs";
import path from "path";

const rename = async () => {
  const __dirname = import.meta.dirname;
  const initialFile = path.join(__dirname, "files", "wrongFilename.txt");
  const finalFile = path.join(__dirname, "files", "properFilename.md");

  try {
    await fsPromises.access(initialFile);

    await fsPromises
      .access(finalFile)
      .then(() => {
        console.log("here");
        throw new Error("FS operation failed");
      })
      .catch(() => {});

    await fsPromises.rename(initialFile, finalFile);
  } catch (error) {
    console.log(error);
    throw new Error("FS operation failed");
  }
};

await rename();
