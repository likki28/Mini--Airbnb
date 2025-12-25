
const { required } = require("joi");
const mongoose=require("mongoose");
const Schema = mongoose.Schema;

const ownuserSchema= new Schema({
    username:{
        type:String,
        required: true,
    },
    email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  }
})

const NewUser=mongoose.model("NewUser",ownuserSchema);
module.exports=NewUser;
