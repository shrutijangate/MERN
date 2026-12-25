const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const db = require('./db')
const {success,error} = require('./util')

const app = express()
app.use(express.json())

app.get("/books", async (req, res) => {
    const sql = "select * from books"
    const [rows] = await db.execute(sql)
    res.json(success(rows))
})

app.get("/books/:booksid", async (req,res)=>{
    const sql = "select * from books where id = ?"
    const [rows] = await db.execute(sql, [req.params.booksid])
    if(rows[0])
        res.json(success(rows[0]))
    else
        res.json(error("books not found"))
})

app.post("/books",async (req, res)=>{
    const sql = "insert into books values(?,?,?,?,?)"
    const {id,name,author,subject,price} = req.body
    const[result] = await db.execute(sql,[id,name,author,subject,price])
    if(result.affectedRows === 1)
        res.json(success({id:result.insertId, name,author,subject,price}))
    else
        res.json(error("books not saved"))
})

app.put("/books/:bookid", async (req,res)=>{
    const sql = "update books set price=? where id=?"
    const {name,author,subject,price} = req.body
    const [result] = await db.execute(sql,[name,author,subject,price,req.params.bookid])
    res.json(success({count:result.affectedRows}))
})

app.delete("/books/:bookid", async (req,res)=>{
    const sql = "delete from books where id=?"
    const [result] = await db.execute(sql,[req.params.bookid])
    res.json(success)({count:result.affectedRows})
})

app.get("/users",async(req,res)=>{
    const sql = "select * from users"
    const[rows] = await db.execute(sql)
    res.json(success(rows))
})

app.listen(process.env.PORT,(err)=>{
    console.log(`server started at port ${process.env.PORT}`)
})