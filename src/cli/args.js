import { argv } from "node:process";

const parseArgs = () => {
  let resultString = "";

  const slicedArgv = argv.slice(2);

  for (let index = 0; index < slicedArgv.length; index += 2) {
    if (index !== 0) {
      resultString += `, ${slicedArgv[index].slice(2)} is ${
        slicedArgv[index + 1]
      }`;
    } else {
      resultString += `${slicedArgv[index].slice(2)} is ${
        slicedArgv[index + 1]
      }`;
    }
  }

  console.log(resultString);
};

parseArgs();
