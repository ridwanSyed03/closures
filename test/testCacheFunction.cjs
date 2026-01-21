const cacheFunction = require("../cacheFunction.cjs");

let result = cacheFunction((arr) => {
  return arr.reduce((acc, curr) => {
    acc += curr;

    return acc;
  }, 0);
});

console.log(result(2, 3, 4));
console.log(result(3, 5));
console.log(result(2, 3, 4));
console.log(result(3, 2, 4));
console.log(result(2, 5, 2));
console.log(result(3, 2, 4));
