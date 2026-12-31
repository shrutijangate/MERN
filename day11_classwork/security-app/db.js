const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
    host:process.env.DB_HOST,
    port:process.env.DB_PORT || 3306,
    user:process.env.DB_USER,
    database:process.env.DB_APPDB,
    password:process.env.DB_PASSWORD,
    connectionLimit:10,
    waitForConnections:true,
    allowPublicKeyRetrieval:true
})

module.exports = db