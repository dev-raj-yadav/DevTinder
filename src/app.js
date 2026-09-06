const express=require("express");

const app=express();
app.get("/getUserData",(req,res)=>{
    //logic of Db call and get User Data
    try{
    throw new Error("Dvndfkgndk");
        res.send("User Data Snet")
    }
    catch(err){
        res.status(500).send("Some error contatcnt support team  ") 
    }

})

app.use("/",(err,req,res,next)=>{
    if(err){
        res.status(401).send("Something went wrong")
    }
})

app.listen(8080,()=>{
    console.log(`App is Listening on port ${8080}`)
})