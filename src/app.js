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
const authRouter=require("./routes/auth.js")
const profileRouter=require("./routes/profile.js")
const requestRouter=require("./routes/request.js")


//signup
//login

app.use("/",authRouter);
//GEt profile
app.use("/",profileRouter);

//connection reuqest router
app.use("/",requestRouter)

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
