function arithmeticExecuter(fn,n1,n2){
    const res= fn(n1,n2)
    console.log(`result - ${res}`)
}

arithmeticExecuter((n1,n2) => n1+n2,20,10)
arithmeticExecuter((n1,n2)=>n1-n2,20,10)
arithmeticExecuter((n1,n2)=>n1*n2,20,10)
arithmeticExecuter((n1,n2)=>n1/n1,20,10)