const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("frontend"));

mongoose.connect("mongodb://127.0.0.1:27017/mini_ecommerce")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

const User = mongoose.model("User", {
  name:String,
  email:{type:String, unique:true},
  password:String
});

const Product = mongoose.model("Product", {
  name:String,
  description:String,
  price:Number,
  image:String
});

app.post("/api/register", async(req,res)=>{
  const {name,email,password}=req.body;
  const hash=await bcrypt.hash(password,10);
  try{
    await User.create({name,email,password:hash});
    res.json({message:"Registered successfully"});
  }catch(e){res.status(400).json({message:"Email already exists"});}
});

app.post("/api/login", async(req,res)=>{
  const user=await User.findOne({email:req.body.email});
  if(!user || !(await bcrypt.compare(req.body.password,user.password)))
    return res.status(401).json({message:"Invalid credentials"});
  const token=jwt.sign({id:user._id},"secret");
  res.json({token,user:{name:user.name,email:user.email}});
});

app.get("/api/products", async(req,res)=>{
  const products=await Product.find();
  res.json(products);
});

app.get("/api/products/:id", async(req,res)=>{
  res.json(await Product.findById(req.params.id));
});

app.post("/api/products", async(req,res)=>{
  res.json(await Product.create(req.body));
});

app.listen(5000,()=>console.log("Server running on port 5000"));