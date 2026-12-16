const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,

  },
  emailId: {
    type: String,
    required: true,
    unique: true,
    trim:true,
    lowercase:true
  },
  password: {
    type: String,
    required: true,
    minLength:8,
    maxLength:50,

  },
  age: {
    type: Number,
    required: true,
  },
  gender: {
    type: String,
    required: true,
    lowercase:true,
    validate(value){
      if(!["male","female","others"].includes(value)){
        throw new Error("Gender data is invalid");
      }
    }
  },
},{timestamps:true});

const User = mongoose.model("User", userSchema);

module.exports = User;
