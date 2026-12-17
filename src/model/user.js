const mongoose = require("mongoose");
const validator=require("validator")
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
    lowercase:true,
    validate(value){
      if(!validator.isEmail(value)){
        throw new Error("Invalid Email address "+value)
      }
    }
  },
  password: {
    type: String,
    required: true,
    minLength:8,
  },
  age: {
    type: Number,
  },
  gender: {
    type: String,
    lowercase:true,
    validate(value){
      if(!["male","female","others"].includes(value)){
        throw new Error("Gender data is invalid");
      }
    }
  },
  skills:{
   type: [String]
  },
  about:{
    type:String,
    default:"About Section"
  }
},{timestamps:true});

const User = mongoose.model("User", userSchema);

module.exports = User;
