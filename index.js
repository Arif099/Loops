// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const numbers = [1, 2, 3, 4, 5];

let sum = 0;
for (const number of numbers) {
  sum += number;
}

console.log(`Array: ${numbers}`);
console.log(`Sum: ${sum}`);
