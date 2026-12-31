const express  = require('express')
const db = require('./db')
const router = express.Router()
const jwt = require('jsonwebtoken')
require('dotenv').config()
const{success,error}=require('./util')
const{authenticate,authorize}=require('./auth')
const bcrypt = require('bcrypt')

router.post("/signin", async(req,res)=>{
    const{email,password} = req.body
    const sql = "select * from users where email=?"
    const[rows] = await db.execute(sql,[email,password])

    if(rows.length==0){
        res.json(error("invalud email or password"))
        return
    }

    const user=rows[0]
    const encPasswd = user.passwd
    const isMatched = await bcrypt.compare(password,encPasswd)
    if(isMatched){
        const token = jwt.sign({id: user.id, role:user.role},process.env.JWT_SECRET)
        res.json(success({token,id:user.id, name:user.name, email:user.email}))

    }
    else
        res.json(error("invalid email or password"))
})

router.patch("/changepasswd/:newpasswd", async(req,res)=>{
    const sql = "update users set passwd=? where id=1"
    const encPasswd = await bcrypt.hash(req.params.newpasswd, 10)
    const [results] = await db.execute(sql,[encPasswd])
    res.json(success(`passprd changed: ${results.affectedRows}`))
})

router.get("/profile", authenticate,async (req,res) => {
    const sql = "select * from users where id=?"
    const[rows] = await db.execute(sql,[req.user.id])
    const user = {...row[0],passwd:"**********"}
    res.json(user)
    
})

module.exports=router