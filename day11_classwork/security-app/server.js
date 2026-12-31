const express = require('express')
require('dotenv').config()
const userRouter = require('./users')
const booksRouter = require('./books')
const {success,error} = require('./util')

const app=express()
app.use(express.json())
app.use("./users",userRouter)
app.use('./books',booksRouter)

app.use((err,req,res,next)=>{
    console.log("error:", err)
    res.json(error(err.message))
})

app.listen(process.env.PORT, (err)=>{
    console.log(`server started at port ${process.env.PORT}`)
})