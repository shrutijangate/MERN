const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const db = require('./db')

const app = express()
app.use(express.json())

// /books endpt -- route
app.get("/books", async (req, res) => {
    const sql = "SELECT * FROM books"
    const [rows] = await db.execute(sql)
    res.json(rows)
})

app.get("/books/:bookid", async(req,res)=>{
    const sql = "select * from books where id =?"
    const [rows] = await db.execute(sql,[req.params.bookid])
    if(rows[0])
        res.json(rows[0])
    else
        res.json("books not found")
})

app.post("/books",async(req,res)=>{
    const sql = "insert into books values(?,?,?,?,?)"
    const{id,name,author,subject,price} = req.body
    const[result] = await db.execute(sql,[id,name,author,subject,price])
    if(result.affectedRows === 1)
        res.json("books saved")
    else
        res.json("nooks not saved")
})

app.put("/books/:bookid",async (req,res)=>{
    const sql = "update books set name = ? ,author=?,subject=?,price=? where id=?"
    const {name,author,subject,price} = req.body
    const [result] = await db.execute(sql, [name, author, subject, price, req.params.bookid])
    if(result.affectedRows === 1)
        res.json("books updated")
    else
        res.json("book not updated")
})
app.listen(process.env.PORT, (err) => {
    console.log(`server started at port ${process.env.PORT}`)
})

app.patch("/books/:bookid/changeprice/:newprice",async (req,res)=>{
    const sql = "update books set price=? where id=?"
    const [result]= await db.execute(sql,[req.params.newprice,req.params.bookid])
    if(result.affectedRows === 1)
        res.json("books price updated")
    else
        res.json("book price not updated")
})
