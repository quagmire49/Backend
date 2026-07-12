import express from "express"
import { Router } from "express";
import { create, deletebyid, deleteroute, readall, readbyusername, update, updatebyid } from "../controllers/user.controller.js";
let userRouter=express(Router())

userRouter.post("/create",create)

userRouter.get("/read",readall)

userRouter.get("/read/:username",readall)

userRouter.put("/update/:id",updatebyid)

userRouter.put("/update",update)

userRouter.delete("/delete/:id",deletebyid)

userRouter.delete("/delete",deleteroute)

export default userRouter