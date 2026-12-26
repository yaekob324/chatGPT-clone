import mysql from 'mysql2/promise'

const db=mysql.createPool({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    port:process.env.DB_PORT,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_DATABASE,
    ssl: { minVersion: 'TLSv1.2', rejectUnauthorized: true }
})

    

export default db;