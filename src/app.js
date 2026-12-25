const express = require("express");
const cookieParser=require("cookie-parser")
const connectDB = require("./config/database.js");
const app = express();
const User = require("./model/user.js");
app.use(express.json());
const jwt=require("jsonwebtoken")
const {isValidData}=require("./utils/validator.js")
const bcrypt=require("bcrypt")
app.use(cookieParser())
const userAuth=require("./middlewares/auth.js")


//singup
app.post("/signup", async (req, res) => {

  try {
     const {firstName,lastName,emailId,password}=req.body;
 
    //validate the data
    isValidData(req);
    //encrypting the passwprd
    const hashPassword=await bcrypt.hash(password,10)
     const user = new User({
    firstName,
    lastName,
    emailId,
    password:hashPassword,
  }
  );

    await user.save();
    res.send("User Added Successfully");
  } catch (err) {
    res.status(400).send("Error saving the user:" + err.message);
  }
});

//login
app.post("/login",async(req,res)=>{
  try{
    //get the email and pass
    const {emailId,password}=req.body;
    //checking whether the email exist or not
    const user=await User.findOne({emailId:emailId})
    if(!user){
      throw new Error("User Not Found")
    }
    //if email exisit then validating the password
    const isPasswordValid=await user.validatePassword(password);
    if(!isPasswordValid){
      throw new Error("Invalid Credintials")
    }
    //create a JWT token
   const token=await  user.getJWT();
    //Add the token to cookie and send the repsone back to user
    res.cookie("token",token,{expires : new Date(Date.now()+8*3600000)});
    res.send("Login Successfully")

  }catch (err) {
    res.status(400).send("Error Logging the user:" + err.message);
  }
})

//GEt profile
app.get("/profile",userAuth,async(req,res)=>{
  try{
    const {user}=req
  res.send(user);

  }catch (err) {
    res.status(400).send("Error Getting the User Profile:" + err.message);
  }
})
// GET user by email
app.get("/user", async (req, res) => {
  const Useremail = req.body.emailId;
  try {
    const users = await User.find({ emailId: Useremail });

    if (users.length === 0) {
      res.status(404).send("User not found");
    } else {
      res.send(users);
    }
  } catch (err) {
    res.status(400).send("Somethign went wrong");
  }
});
//Feed the API - GET /feed -get all the users form the database
app.get("/feed", async (req, res) => {
  try {
    const users = await User.find({});
    res.send(users);
  } catch (err) {
    consoe.log(err);
    res.status(400).send("Somethig went wrong");
  }
});

app.delete("/user", async (req, res) => {
  const userId = req.body.userId;
  try {
    const users = await User.findByIAndDelete(userId);
    res.send("User deleted successfully");
  } catch (err) {
    res.status(400).send("Error in deleting");
  }
});

app.patch("/user/:userId", async (req, res) => {
  const userId = req.params.userId;
  const data = req.body;
  try {
    const ALLOWED_UPDATES = ["firstName", "lastName", "age", "gender", "photoUrl"];

const isALLOWED_UPDATES = Object.keys(req.body).every((k) =>
  ALLOWED_UPDATES.includes(k)
);
if(!isALLOWED_UPDATES){
  res.status(400).send("Updates not allowed")
}

    
    const user = await User.findByIdAndUpdate( userId , data, {
      returnDocument: "before",runValidators:true,
    });
    console.log(user);
    res.send("User Updated successfully");
  } catch (err) {
     console.log(err)
    res.status(400).send("Something went wrong on updating");
  }
});

app.get("/check", async (req, res) => {
  try {
    const indexes = await User.collection.indexes();
    res.json(indexes);
  } catch (err) {
    console.log(err);
    res.status(500).send(err.message);
  }
});

connectDB()
  .then(() => {
    console.log("DataBase Connected Successfully");
    app.listen(7777, () => {
      console.log("Server is Successfully listenting on port 7777...");
    });
  })
  .catch((err) => {
    console.log("Error Occuered while connecting Database");
  });
