import mongoose from "mongoose";

const connect_DB = async()=>{
  try {
    await mongoose.connect(process.env.MONGO)
    .then(()=>{
      console.log("DB is connected")
    })
  } catch (error) {
    console.log("error in connecting DB");
    console.log(error);
  }
}