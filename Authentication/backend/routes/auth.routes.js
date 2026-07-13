import express,{Router} from "express"
import { signup } from "../controllers/auth.controllers.js"
import { login } from "../controllers/auth.controllers.js"
import { logout} from "../controllers/auth.controllers.js";
const authRouter=express(Router())

authRouter.post("/signup",signup)
authRouter.post("/login",login)
authRouter.post("/logout",logout)
export default authRouter