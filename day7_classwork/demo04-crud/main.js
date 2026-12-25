const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
    host:process.env.DB_HOST,
    port:process.env.DB_PORT || 3306,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_APPDB,
    connectionLimit:10,
    waitForConnection:true
})

async function getAllUsers(){
    try{
        const[rows] = await db.execute("select * from users")
        return rows
    }
    catch(err){
        console.log("error: ",err)
    }
}

async function getUserByEmail(email){
    try{
        const sql = "select * from users where email = ?"
        const[rows] = await db.execute(sql,[email])
        return rows[0] || null
    }
    catch(err){
        console.log("error: ",err)
    }
}

async function updatePassword(userId,newPasswd){
    try{
        const sql = "update users set passwd=? where id=?"
        const[result] = await db.execute(sql,[newPasswd,userId])
        return result.affectedRows
    }
    catch(err){
        console.log("error:" ,err)
    }
}

async function main(){
    try{
       // const users = await getAllUsers()
        //console.log(users)

        /*const email = 'nilesh@gmail.com'
        const user = await getUserByEmail(email)
        if(user!=null)
            console.log("found: ",user)
        else
            console.log("user not found")

        */
        

         const count = await updatePassword(1, 'admin#123')
         console.log("passwords changed",count)
    }
    catch(err){
        console.log("error: ",err)
    }
    finally{
        await db.end()
    }
}
main()