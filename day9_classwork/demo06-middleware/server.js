const express = require('express')
const app = express()

app.use((req,res,next)=>{
    console.log("middleware1: pre-processing...", req.url)
    next()
    console.log("mw1: post-processing...")
})

app.use((req,res,next)=>{
    console.log("mw1: pre-processing")
    next()
    console.log("mw2:post-processing")
})

app.use((req,res,next)=>{
    console.log("mw3:pre-processing")
    next()
    console.log("mw3:post-processing")
})

app.get("/", (req,res)=>{
    res.send("hellooo")
})

app.get("/test",(req,res)=>{
    throw new Error("some error occured")
})

app.use((err,req,res,next)=>{
    console.log("Error:",err)
    res.json({status:"error","message": err.message})
})

app.listen(5000, (err)=>{
    console.log("server started at port 5000")
})