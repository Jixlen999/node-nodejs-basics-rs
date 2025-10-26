import { loadEnvFile } from "node:process";

const parseEnv = () => {
  let resultString = "";
  (async () => {
    await loadEnvFile();
    Object.entries(process.env).forEach(([key, value], index) => {
      if (key.startsWith("RSS_")) {
        if (resultString.length !== 0) {
          resultString += `; ${key}=${value}`;
        } else {
          resultString += `${key}=${value}`;
        }
      }
    });

    console.log(resultString);
  })();
};

parseEnv();
