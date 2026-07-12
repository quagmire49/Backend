import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
dotenv.config()
import User from "./models/user.js"
import connectDb from "./config/db.js"
import userRouter from "./routes/user.routes.js"
const app=express()
const port=process.env.PORT || 5000
app.use(express.json())

app.use("/api",userRouter)

app.listen(port,()=>{
  connectDb()
  console.log(`server is started and running on ${port}`);
})