import { Transform } from "node:stream";

const transform = async () => {
  const transformedStream = new Transform({
    transform(chunk, encoding, callback) {
      const reversedResult = chunk.toString().split("").reverse().join("");
      callback(null, reversedResult);
    },
  });
  process.stdin.pipe(transformedStream).pipe(process.stdout);
};

await transform();
