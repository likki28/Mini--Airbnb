const express = require("express");
const app = express();
const mongoose = require("mongoose");
const session=require('express-session');
const flash = require('connect-flash');
const passport=require("passport");
const localStrategy=require("passport-local");
const User=require("./models/user.js");
const bcrypt = require('bcrypt');

const methodOverride = require("method-override");
const path = require("path");
const ejsMate = require("ejs-mate");


const dayjs = require("dayjs");
app.locals.dayjs = dayjs;
const ExpressError = require("./ExpressError.js");

const listingRoute = require("./routes/listing.js");
const reviewRoute = require("./routes/review.js");
const userRoute=require("./routes/user.js");
app.use(express.static(path.join(__dirname, "/public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);

console.log("User model:", User);
console.log("Authenticate method:", typeof User.authenticate);

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

// app.get("/testListing", async (req, res) => {
//   let sampleListing = new Listing({
//     title: "My new Villa",
//     description: "by the beach",
//     image: "",
//     price: 200,
//     location: "texas",
//     country: "United States",
//   });

//   await sampleListing.save();

//   console.log("sample was saved");
//   res.send("successful");
// });
const sessionOptions={
  secret:"mysupersecretcode",
  resave:false,
  saveUninitialized: true,
  cookie:{
    expires: Date.now()+7*24*60*60*1000,
    maxAge: 7*24*60*60*1000,
    httpOnly: true,
  }

}

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new localStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());




//Routes

app.use("/listings", listingRoute);
app.use("/listings/:id/reviews", reviewRoute);
app.use("/",userRoute);


app.get("/", (req, res) => {
  res.send("HI I am ROOT");
});

app.get("/error", (req, res) => {
  try {
    throw new Error("invalid response");
  } catch (error) {
    next(error);
  }
});

app.all("*", (req, res, next) => {
  next(new ExpressError(404, "Page Not Found"));
});

app.use((err, req, res, next) => {
  let status = err.statusCode || err.status || 500;

  let message = err.message || "something went wrong";

  res.status(status).render("error.ejs", { message });
});

app.listen(8080, () => {
  console.log("server is listening to port 8080");
});
