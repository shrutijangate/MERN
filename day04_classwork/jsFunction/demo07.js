
function arithmeticExecuter(fn,n1,n2){
    const res=fn(n1,n2)
    console.log(`result - ${res}`)
}

function add(n1,n2){
    return n1+n2
}

function sub(n1,n2){
    return n1-n2
}

function mult(n1,n2){
    return n1* n2
}

function div(n1,n2){
    return n1/n2
}


arithmeticExecuter(add,20,10)
arithmeticExecuter(sub,20,10)
arithmeticExecuter(mult,20,10)
arithmeticExecuter(div,20,10)