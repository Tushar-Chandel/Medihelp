const express = require("express");
const userSchema = new mongoose.Schema({
  roll_no: { type: Number, required: true, unique: true },
  first_name: { type: String, required: true },
  last_name: { type: String, required: false },
  email: { type: String, required: true, unique: true },
});
const user = mongoose.model("users", userSchema);
module.exports = user;
