
const mongoose = require("mongoose");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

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
    trim: true,
    lowercase: true,
    validate(value) {
      if (!validator.isEmail(value)) {
        throw new Error("Invalid Email address " + value);
      }
    }
  },
  password: {
    type: String,
    required: true,
    minLength: 8,
  },
  age: {
    type: Number,
  },
  gender: {
    type: String,
    lowercase: true,
    validate(value) {
      if (!["male", "female", "others"].includes(value)) {
        throw new Error("Gender data is invalid");
      }
    }
  },
  skills: {
    type: [String]
  },
  about: {
    type: String,
    default: "About Section"
  },
  photoUrl:{
    type:String,
    
    defualt:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTh1pLlmnu9qHOG3fyLc3uTB7VpCbi5a6F0CxzgaEPBzQ&s=10",
    validate(value){
      if(!validator.isURL(value)){
        throw new Error('Invalid Photo URL: '+value)
      }
    }
  }
}, { timestamps: true });

// JWT method
userSchema.methods.getJWT = async function() {
  return jwt.sign(
    { _id: this._id },
    "DEV@TINDER2552",
    { expiresIn: "7d" }
  );
};

// Password validation method
userSchema.methods.validatePassword = async function(passwordInputByUser) {
  return await bcrypt.compare(passwordInputByUser, this.password);
};

// Create model AFTER defining methods
const User = mongoose.model("User", userSchema);

module.exports = User;
