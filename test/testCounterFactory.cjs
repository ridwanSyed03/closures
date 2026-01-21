const counterFactory=require("../counterFactory.cjs");

let counter=counterFactory();

console.log(counter.increment());
console.log(counter.decrement());