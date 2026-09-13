const mongoose=require("mongoose");
const connectDB=async()=>{
await mongoose.connect(
   "mongodb+srv://vu241fa04624_db_user:3xK1tfbUfYXUMQ67@namstenode.elinidy.mongodb.net/devTinder"
)
}
module.exports=connectDB;