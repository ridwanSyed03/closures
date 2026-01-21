function cacheFunction(cb) {
  const cache = {};
  // Should return a function that invokes `cb`.
  // A cache (object) should be kept in closure scope.
  // The cache should keep track of all arguments have been used to invoke this function.
  // If the returned function is invoked with arguments that it has already seen
  // then it should return the cached result and not invoke `cb` again.
  // `cb` should only ever be invoked once for a given set of arguments.

  return function invokeCb(...arr) {
    let argString = arr.sort().join();

    if (!cache.hasOwnProperty(argString)) {
      console.log("function called");
      cache[argString] = cb(arr);
    }
    return cache[argString];
  };
}

module.exports=cacheFunction;
