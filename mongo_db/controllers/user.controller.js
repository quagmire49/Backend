import User from "../models/user.js";
export const create=async (req,res)=>{
  let{name,email,age,username}=req.body;
  try{
    const newUser=await User.create({
      name,
      age,
      email,
      username
    })
    return res.status(201).json({message:"User Created"})
  }
  catch(error){
    return res.status(400).json({message:error})
  }
}

export const readall=async(req,res)=>{
  try{
    // const users=await User.find({name:{$ne:"geetesh"}})
    //  const users=await User.find({age:{$gt:18}})
    // const users=await User.find({$and:[{age:{$lt:17}},{name:{$ne:"mikasa"}}]})
    const users=await User.find()
    console.log(users);
    return res.status(201).json(users)
  }
  catch(error){
    return res.status(400).json({message:"users not found"})
  }
}

export const readbyusername=async(req,res)=>{
  try{
    const users=await User.findOne({username:req.params.username})
    return res.status(201).json(users)
  }
  catch(error){
        return res.status(400).json({message:"users not found"})
  }
}

export const updatebyid=async(req,res)=>{
  try{
    let{name,age}=req.body
    let id=req.params.id
    let user=await User.findByIdAndUpdate(id,{name,age},{new:true})
    return res.status(201).json(user)
  }
  catch(error){
        return res.status(400).json({message:"users not found"})
  }
}

export const update=async(req,res)=>{
  try{
    let{name,age,email}=req.body
    let user=await User.updateOne({email},{name,age},{new:true})
    return res.status(201).json({message:"user updated"})
  }
  catch(error){
        return res.status(400).json({message:"users not found"})
  }
}

export const deletebyid=async(req,res)=>{
  try{
    let id=req.params.id
    const user=await User.findByIdAndDelete(id)
    return res.status(201).json(user)
  }
  catch(error){
        return res.status(400).json({message:"users not found"})
  }
}

export const deleteroute = async (req,res)=>{
  try{
      let{username}=req.body
      const user=await User.deleteOne({username:username})
      return res.status(201).json(user)
  }
  catch(error){
        return res.status(400).json({message:"users not found"})
  }
}