function higherOrderFunction(fn){
    fn()
}

function f1(){
    console.log("inside f1")
}

function f2(){
    console.log("inside f2")
}

function f3(){
    console.log("inside f3")
}

higherOrderFunction(f1)
higherOrderFunction(f2)
higherOrderFunction(f3)