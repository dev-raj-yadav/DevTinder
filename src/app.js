const express = require("express");

const connectDB = require("./config/database.js");
const app = express();
const User = require("./model/user.js");
app.use(express.json());

//singup
app.post("/signup", async (req, res) => {
  const user = new User(req.body);
  try {
    await user.save();
    res.send("User Added SUccessfully");
  } catch (err) {
    res.status(400).send("Error saving the user:" + err.message);
  }
});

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
    res.status(400).send("Somethig went wrong");
  }
});

//findOne
app.get("/feedone", async (req, res) => {
  const userEmail = req.body.emailId;
  try {
    const users = await User.findOne({ emailId: userEmail });

    if (!users) {
      res.status(400).send("There some error");
    } else {
      res.send(users);
    }
  } catch (err) {
    res.status(404).send("some error came");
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
