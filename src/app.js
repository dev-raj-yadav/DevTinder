const express=require("express");

const connectDB=require("./config/database.js")
const app=express();
const User=require("./model/user.js");
app.use(express.json());

app.post("/signup",async (req,res)=>{
    
   
     const user=new User(req.body);
    try{
    await user.save(); 
    res.send("User Added SUccessfully");
    }catch(err){
        res.status(400).send("Error saving the user:"+ err.message)
    }
})
connectDB().then(()=>{
    console.log("DataBase Connected Successfully");
    app.listen(7777,()=>{
    console.log("Server is Successfully listenting on port 7777...");
})
}).catch((err)=>{
    console.log("Error Occuered while connecting Database")
})
