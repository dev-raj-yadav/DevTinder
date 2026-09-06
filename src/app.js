const express=require("express");

const app=express();

app.use("/users",[(req,res,next)=>{
console.log("1st req")
next()
},(req,res,next)=>{
    console.log("2nd req")
    next();
}],(req,res,next)=>{
    console.log("3rd req"); 
    next();
}
)
app.listen(8080,()=>{
    console.log(`App is Listening on port ${8080}`)
})