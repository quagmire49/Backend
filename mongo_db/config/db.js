import mongoose from "mongoose"

const connectDb=async ()=>{
  try{
   await mongoose.connect(process.env.MONGODB_URL)
   console.log("MongoDB conencted");
  }
  catch(error){
    console.log("database error",error);
  }
}

export default connectDb