const express=require("express");
const profileAuth=express.Router();
const userAuth=require("../middlewares/auth")
profileAuth.get("/profile",userAuth,async(req,res)=>{
  try{
    const {user}=req
  res.send(user);
  }catch (err) {
    res.status(400).send("Error Getting the User Profile:" + err.message);
  }
})
module.exports=profileAuth;