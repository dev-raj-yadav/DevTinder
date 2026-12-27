const express=require("express");
const ConnectionRequest=require("../model/connectionRequest")
const requestRouter=express.Router();
const userAuth=require("../middlewares/auth")
const User=require("../model/user");
const { connection } = require("mongoose");
requestRouter.post("/request/:status/:toUserId",userAuth, async (req,res)=>{
    try{

   const fromUserId=req.user._id;
   const toUserId=req.params.toUserId
   const status=req.params.status
   const isAllowedStatus=["ignore","interested"];
        if(!isAllowedStatus.includes(status)){
            throw new Error("Error in status");
        }
        const toUser=await User.findById(
            toUserId
        )
        if(!toUser){
         throw new Error("User is not found that you want to send request");
        }
        
    const existingConnectionRequest=await ConnectionRequest.findOne({
        $or:[
       { toUserId,
        fromUserId},{fromUserId:toUserId,toUserId:fromUserId}
        ]
    }) 
    if(existingConnectionRequest){
        throw new Error("Error Sending Request");
    }
   const connectionRequest=new ConnectionRequest({
    fromUserId,
    toUserId,
    status
   })

   const data=await connectionRequest.save()
   res.json({
    message:"Connection sent Successfully",
    data,
   })
}catch(err){
    res.status(400).send("ERROR :"+err.message )
}
})

module.exports=requestRouter;