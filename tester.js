const express = require("express");
const app = express();
const userRoutes = require("./test.js");

app.use("/users", userRoutes);

const cookieParser = require("cookie-parser");
app.use(cookieParser("code"));

//set cookie
app.get("/set-cookie", (req, res) => {
  res.cookie("user", "swetha", { signed: true });
  res.send();
});

app.get("/get-cookie", (req, res) => {
  res.send(req.signedCookies.user);
});
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
