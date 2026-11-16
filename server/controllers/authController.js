import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
const tokenFor = id => jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"7d"});
export async function register(req,res) {
  const {name,email,password,confirmPassword,...profile}=req.body;
  if (!name || !email || !password) return res.status(400).json({message:"Name, email and password are required"});
  if (password.length < 8) return res.status(400).json({message:"Password must contain at least 8 characters"});
  if (confirmPassword !== undefined && password !== confirmPassword) return res.status(400).json({message:"Passwords do not match"});
  if (await User.findOne({email})) return res.status(409).json({message:"Email is already registered"});
  const user=await User.create({name,email,password:await bcrypt.hash(password,12),...profile});
  res.status(201).json({token:tokenFor(user.id),user:{id:user.id,name:user.name,email:user.email}});
}
export async function login(req,res) {
  const user=await User.findOne({email:req.body.email}).select("+password");
  if (!user || !(await bcrypt.compare(req.body.password||"",user.password))) return res.status(401).json({message:"Invalid email or password"});
  res.json({token:tokenFor(user.id),user:{id:user.id,name:user.name,email:user.email}});
}
export async function me(req,res){res.json({user:req.user});}
export async function updateProfile(req,res){
  const allowed=["name","college","course","branch","semester","graduationYear"];
  for(const key of allowed) if(req.body[key]!==undefined) req.user[key]=req.body[key];
  await req.user.save(); res.json({user:req.user});
}