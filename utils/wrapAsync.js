module.exports=(fn) =>{
    return (req, res, next)=> {
        fn(req, res, next).catch(next);
    }
}
// convert all these into arrow function.
// it takes parameter as a function return function to execute the fn with req res next;
