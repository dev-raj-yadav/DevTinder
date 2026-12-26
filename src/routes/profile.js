const express=require("express");
const profileAuth=express.Router();
const userAuth=require("../middlewares/auth")
const {validateEditProfileData}=require("../utils/validator")
profileAuth.get("/profile/view",userAuth,async(req,res)=>{
  try{
    const {user}=req
  res.send(user);
  }catch (err) {
    res.status(400).send("Error Getting the User Profile:" + err.message);
  }
})

profileAuth.patch("/profile/edit",userAuth,async(req,res)=>{
  try{
    if(!validateEditProfileData(req)){
      throw new Error("Edit data is not valid")
    }
    const loggedInUser=req.user;
    console.log(loggedInUser);
    Object.keys(req.body).forEach((key)=>{
      loggedInUser[key]=req.body[key]
    })
    console.log(loggedInUser)
    await  loggedInUser.save();
    res.send("User edited successfully");
  }catch(err){
    res.status(400).send("ERROR : "+err.message);
  }
})

module.exports=profileAuth
