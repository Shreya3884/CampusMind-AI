import {Router} from "express";
import {register,login,me,updateProfile} from "../controllers/authController.js";
import {protect} from "../middleware/auth.js";
import {asyncHandler} from "../utils/asyncHandler.js";
const r=Router();
r.post("/register",asyncHandler(register)); r.post("/login",asyncHandler(login));
r.get("/me",protect,asyncHandler(me)); r.patch("/profile",protect,asyncHandler(updateProfile));
export default r;