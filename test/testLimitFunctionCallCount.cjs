const limitFunctionCallCount=require("../limitFunctionCallCount.cjs");

let result=limitFunctionCallCount(()=>{
    console.log("a");
},2);

result();
result();
result();
result();
result();