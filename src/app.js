const express=require("express");

const app=express();

app.get("/users",(req,res)=>{
    res.send({firstName:"Dev",lastName:"Raj"});
})

app.post("/users",(req,res)=>{
    res.send("Saved data to database")
})

app.delete("/users",(req,res)=>{
    res.send("data deleted ")
})

app.use("/test",(req,res)=>{
    res.send("Hi from test")
})

app.listen(3000,()=>{
    console.log("Server is listetning")
})