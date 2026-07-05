const fs = require("fs");
const express = require("express");
const app = express();
const port = 8000;

const user_route = require("./routes/user");
const mongoose = require("mongoose");
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.listen(port, () => {
  console.log("Started");
});
mongoose
  .connect("mongodb://localhost:27017/test")
  .then(() => console.log("Connected"))
  .catch((err) => console.log(err));
app.use("/users", user_route);
