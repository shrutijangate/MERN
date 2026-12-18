function Person(name = " ",age =0){
    this.name = name
    this.age=age
}

const p1 = new Person()
console.log(p1)

const p2 = new Person("shruti",21)
console.log(p2)

const p3 = new Person("netra",21)
console.log(p3)

const p4 = new Person("abc",21)
p4.phn = 9482840128
p4.city =  "pune"
console.log(p4)