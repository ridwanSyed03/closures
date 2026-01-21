function counterFactory() {
    // Return an object that has two methods called `increment` and `decrement`.
    // `increment` should increment a counter variable in closure scope and return it.
    // `decrement` should decrement the counter variable and return it.

    let count=0;

    function increment(){
        count++;
        return count;
    }

    function decrement(){
        count--;
        return count;
    }

    return{
        increment,decrement
    }
}

module.exports=counterFactory;