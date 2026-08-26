const express=require("express");

const app=express();

app.get("/users/:id",(req,res)=>{
    console.log(req.params);
    res.send({firstName:"Dev",lastName:"Raj"});
})




app.listen(3000,()=>{
    console.log("Server is listetning")
})