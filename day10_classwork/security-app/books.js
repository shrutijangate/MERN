const express = require('express')
const db = require('./db')
const router = express.Router()
require('dotenv').config()
const {success,error} = require('./util')
const {authenticate} = require('./auth')

router.get("/", authenticate,async(req,res)=>{
    const sql = "select * from books"
    const[rows] = await db.execute(sql)
    res.json(success(rows))
})

router.post("/",async (req,res)=>{
    const sql = "insert into books values(?,?,?,?,?)"
    const{id, name, author, subject, price} = req.body
    const[result] = await db.execute(sql,[id,name,author,subject,price])
    if(result.affectedRows === 1)
        res.json(success({id:result.insertId,name,author,subject,price}))
    else
        res.json(error("book not saved"))

})

router.delete("/:bookid", async(req,res)=>{
    const sql = "delete from books where id = ?"
    const [result] = await db.execute(sql,[req.params.bookid])
    res.json(success({count:result.affectedRows}))
})


module.exports=router