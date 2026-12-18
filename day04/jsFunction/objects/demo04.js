const arr1 = []
arr1.push(100)
arr1.push(200)
arr1.push(300)
arr1.push(400)

arr1[6]=50

console.log(arr1)

//for(let i=0; i<arr1.length;i++){
  //  console.log(arr1[i])
//}

for(let e of arr1){
    console.log(e)
}