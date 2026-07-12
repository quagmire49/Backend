import express from "express"
const app=express()
const PORT=8000
let password="geetesh123"
app.use(express.json())

app.use((req,res,next)=>{
  if(req.body.pass!=password){
        res.send("response doesent match");
  } 
  next()
})
// app.get("/",(req,res)=>{
//   console.log(req.headers);
//   console.log(req.get("user-agent"));
//   res.set("x-username","geetesh")
//   res.removeHeader("x-powered-by")
//   res.json({name:"geetesh",age:20})
// })
app.post("/",(req,res)=>{
  console.log(req.body);
  res.send({success:true})
})

app.listen(PORT,()=>{
  console.log(`server running on ${PORT}`)
})