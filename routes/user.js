const express = require("express");
const user = require("../models/user");
const router = express.Router();
const wrapAsync=require("../utils/wrapAsync")

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const NewUser=require("../models/ownuser");


router.get("/signup",(req,res)=>{
    

    res.render("users/signup");


});



router.post("/signup", wrapAsync(async (req,res)=>{
    try{let {username, email, password}=req.body;
    const newUser= new user({email, username});
    const registeredUser=await user.register(newUser,password);
    req.flash("success","welcome to wanderlust");
    res.redirect("/listings");}catch(e){
        req.flash("error",e.message);
        res.redirect("/signup.ejs")
    }
    

    

}));



module.exports=router;
