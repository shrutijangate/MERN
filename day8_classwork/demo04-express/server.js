const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const db = require('./db')

const app = express()
app.use(express.json())

app.get("/books",async (req,res)=>{
    const sql = "select * from books"
    const [rows] = await db.execute(sql)
    res.json(rows)
})

app.listen(process.env.PORT,(err)=>{
    console.log(`server started at port ${process.env.PORT}`)
})