const express = require("express");
const user = require("../models/user");
const router = express.Router();


router.get("/signup",(req,res)=>{
    

    res.render("users/signup");


});

router.post("/signup", async (req,res)=>{
    let {username, email, password}=req.body;
    const newUser= new user({email, username});
    user.register(newUser,password);
})



module.exports=router;
