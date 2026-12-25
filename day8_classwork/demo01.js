function demo01(){
    //js object with hardcoded values
    const p1 = {
        id:1,
        title:"mac book pro",
        price:15000
    }
    console.log("p1:",p1)
}
demo01()

function demo02(){
    //js object with values given in variabels
    const p2_id=2
    const p2_title="iphone 18"
    const p2_price=120000

    const p2={
        id:p2_id,
        title:p2_title,
        price:p2_price
    }
    console.log("p2:",p2)
}
demo02()

function demo03(){
    const id=3
    const title = "ipad pro"
    const price = 125000

    const p3={id,title,price}

    console.log("p3:",p3)
}
demo03()

function demo04(){
    //object destructing
    
     const p1 = {
        id: 1,
        title: "Mac Book Pro",
        price: 150000
    }
    const{id,title,price}=p1
    console.log("id:",id,",name:",title,",price:",price)
}
demo04()

function demo05(){
    //array destructring
    const arr = [10,20,30]
    const[n1,n2,n3]=arr
    console.log(n1,n2,n3)
}
demo05()