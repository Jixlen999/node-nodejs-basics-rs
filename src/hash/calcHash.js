import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import path from "node:path";

const calculateHash = async () => {
  const hash = createHash("sha256");
  const filePath = path.resolve(
    import.meta.dirname,
    "files",
    "fileToCalculateHashFor.txt"
  );
  const stream = createReadStream(filePath);

  stream.on("data", (chunk) => {
    hash.update(chunk);
  });

  stream.on("end", () => {
    console.log(hash.digest("hex"));
  });
};

await calculateHash();
