import generateToken from "../config/token.js"
import User from "../models/user.model.js" 
import bcrypt from "bcryptjs"
export const signup= async(req,res)=>{
  try {
    const {firstname,lastname,email,password,username}=req.body
    if(!firstname||!lastname||!email||!password||!username){
      return res.status(400).json({message:"send all details"})
    }
    let existUser= await User.findOne({email})
    if(existUser){
      return res.status(400).json({message:"User already exist"})
    }
    const hashedPassword=await bcrypt.hash(password,10);

    const user=await User.create({
      firstname,
      lastname,
      email,
      password:hashedPassword,
      username
    })

    console.log(user);

let token;
try {
  token = generateToken(user._id);
} catch (error) {
  console.log(error);
}

    res.cookie("token",token,{
      httpOnly:true,
      secure:process.env.NODE_ENVIRONMENT == "production",
      sameSite:"strict",
      maxAge:7*24*60*60*1000
    })
    
    return res.status(201).json({user:{
      firstname,
      lastname,
      email,
      username
    }})

  } catch (error) {
    console.error(error);
    return res.status(500).json({message:"internal server error"})
  }
}

export const login = async(req,res)=>{
  try {
    const {email,password}=req.body
    let existUser=await User.findOne({email})
    if(!existUser){
      res.status(400).json({message:"User does not exist"})
    }
    let match=await bcrypt.compare(password,existUser.password)

    if(!match){
      return res.status(400).json({message:"Incorrect Password"})
    }
    let token;

try {
  token = generateToken(existUser._id);
} catch (error) {
  console.log(error);
}

    res.cookie("token",token,{
      httpOnly:true,
      secure:process.env.NODE_ENVIRONMENT == "production",
      sameSite:"strict",
      maxAge:7*24*60*60*1000
    })

      return res.status(200).json({user:{
      firstname:existUser.firstname,
      lastname:existUser.lastname,
      email:existUser.email,
      username:existUser.username
    }})
  } catch (error) {
    res.status(500).json(error)
  }
}

export const logout= async(req,res)=>{
  try {
    res.clearCookie("token")
    res.status(200).json({message:"logout sucessfully"})
  } catch (error) {
        res.status(500).json(error)
  }
}