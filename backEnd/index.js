import 'dotenv/config'
import express from "express"
import db from "./db/db.config.js"
import mainRouter from "./src/api/main.routes.js"
import {errorHandler} from "./src/controller/error.controller.js"
import cors from "cors" 
const app=express()

app.use(cors())
app.use(express.json())

app.use("/api",mainRouter)

const PORT=process.env.PORT

async function startServer(){
    try{
        const connection=await db.getConnection()
        connection.release() 
        console.log("Database connected successfully")
        app.listen(PORT,()=>{
            console.log(`Server is running on port ${PORT}`)
        })
    } catch (error) {
        console.error("Error connecting to the database:", error)
    }
   
}

startServer()
app.use(errorHandler)

