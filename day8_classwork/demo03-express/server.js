const express = require("express")
const dotenv = require("dotenv")
dotenv.config()

const app = express()

app.use(express.json())

app.get("/",(req,res)=>{
    res.send("hello js")
})

app.get("/greet",(req,res)=>{
    res.send("good mrngg")
})

app.get("/product",(req,res)=>{
    res.json({
        id:1,
        title:"iphone",
        price:120000
    })
})

app.listen(process.env.PORT,(err)=>{
    if(!err)
        console.log(`server started at port ${process.env.PORT}`)
    else
        console.log("server error:",err)
})