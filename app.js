const dotenv = require("dotenv");
dotenv.config();

const argv = process.argv.slice(2);

let nameFromArgs;

const eqArg = argv.find(arg => arg.startsWith("--name="));
if (eqArg) {
  nameFromArgs = eqArg.split("=")[1];
} else {
  const idx = argv.indexOf("--name");
  if (idx !== -1 && idx + 1 < argv.length && !argv[idx + 1].startsWith("--")) {
    nameFromArgs = argv[idx + 1];
  }
}

const name = nameFromArgs || process.env.NAME || "unknown user";

console.log(`Hello ${name}!`);