function add(a,b){
    //string template
    console.log(`a+b=${a+b}`)
}
const op1=add
op1(22,7)


//anonymous function:a function without name
const op2 = function(a,b){
    console.log(`a - b = ${a-b}`)
   
}
op2(20,10)

//lambda function-multiline
const op3 = (a,b)=>{
    const res = a*b
    console.log(`a*b = ${res}`)
}
op3(20,3)

//lambda function-oneline
const op4 = (a,b)=>console.log(`a/b=${a/b}`)
op4(10,2)

//higher order function:A function that accepts another function as an argument or returns a function is called a Higher-Order Function (HOF).
function doOperation(a, b, op) {
    op(a, b)
}
doOperation(22, 7, (x,y) => console.log(`a % b = ${x % y}`))

console.log("--------------------------------------")

//callback fn-defined by deveoper and called by system
countries=["india","usa","egypt"]
countries.forEach((name)=>console.log(name))
console.log("--------------")