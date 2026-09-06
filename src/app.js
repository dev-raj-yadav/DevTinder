const express=require("express");
const {adminAuth,userAuth}=require("./middlewares/auth");

const app=express();

app.use("/admin",adminAuth)
app.use("/user",userAuth,(req,res)=>{
    res.send("Data sent"); 
});


app.get("/admin/getAllData",(req,res,next)=>{
    //Logic of checking  the request is authorized
   res.send("Sent All Date")
})

app.get("/admin/deleteAllData",(req,res)=>{
    //Logic of Deleting the data
    res.send("Deleted All Data");
})





app.listen(8080,()=>{
    console.log(`App is Listening on port ${8080}`)
})