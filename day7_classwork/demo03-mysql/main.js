const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()


async function displayAllUsers(){
    try{
        
        /*const db = await mysql.createConnection({
            host:"localhost",
            port:3306,
            user:"root",
            password:"manager",
            database:"mern_db"
        })
        */

         const db = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_APPDB
        })
        const[rows,cols] = await db.execute("select * from users")
        console.log(rows)
        console.log("----------------------")
        console.log(cols)

        await db.end()
    }catch(err){
        console.log("error:",err.message)
    }
}

console.log("main begins")
displayAllUsers()
console.log("main goodbye")

//Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser