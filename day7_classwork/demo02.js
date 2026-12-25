async function displayMessage(){
    console.log("displaying msg---")

    await new Promise(resolve =>setTimeout(resolve,5000))
    console.log("displayed msg")
}

console.log("before displayMessage()...")
displayMessage()

console.log("after displayMessage()...")