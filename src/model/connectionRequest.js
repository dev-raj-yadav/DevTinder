const mongoose=require('mongoose');
const connectionRequestSchema=new mongoose.Schema({
    toUserId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
    },
    fromUserId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,

    },
    status:{
        type:String,
        required:true,
        enum:{
            values:["ignore","interested","accepted","rejected"],
            message:`{value} is incorrect status type`
        }
    }
    
},{timestamps:true});
connectionRequestSchema.index=({fromUserId:1,toUserId:1})

connectionRequestSchema.pre("save",async function(next){
    const connectionRequest=this;
    if(connectionRequest.toUserId.equals(connectionRequest.fromUserId)){
        throw new Error("cannot send connection request");
    }

})


const ConnectionRequest= mongoose.model("ConnectionRequest",connectionRequestSchema);

module.exports=ConnectionRequest;

