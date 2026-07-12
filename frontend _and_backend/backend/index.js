import express from "express"
import cors from "cors"
const app=express()
const PORT=8000

app.use(express.json())
app.use(cors({
  "origin":"http://localhost:5173"
}))
app.get("/",(req,res)=>{
  res.json({name:"geetesh",age:20})
})
app.post("/",(req,res)=>{
  console.log(req.body);
  res.send({success:true})
})

app.listen(PORT,()=>{
  console.log(`server running on ${PORT}`)
})