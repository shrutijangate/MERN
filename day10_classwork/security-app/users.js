const express = require('express')
const db = require('./db')
const router = express.Router()
const jwt = require('jsonwebtoken')
require('dotenv').config()
const{success,error} = require('./util')


router.get("/", async(req,res)=>{
    const sql = "select * from users"
    const[rows] = await db.execute(sql)
    res.json(success(rows))
})

router.post("/signin", async(req,res)=>{
    const{ email,password} = req.body
    const sql = "select * from users where email = ?"
    const[rows]= await db.execute(sql,[email])

    if(rows.length==0){
        res.json(error("invalid email or password"))
        return
    }

    const user = rows[0]
    if(user.passwd  === password){
        const token = jwt.sign({id: user.id, role:user.role}, process.env.JWT_SECRET)
        res.json(success({token, id:user.id, name:user.name, email:user.email}))
    }
    else
        res.json(error("invalid email or password"))
})

module.exports = router