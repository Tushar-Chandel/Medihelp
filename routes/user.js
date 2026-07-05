const express = require("express");
const router = express.Router();
const user = require("./models/model");
router.post("/", async (req, res) => {
  const body = req.body;
  if (!body.roll_no || !body.first_name || !body.email) {
    return res.status(400).json({
      error: "roll_no, first_name and email are required",
    });
  }
  try {
    const result = await user.create({
      roll_no: body.roll_no,
      first_name: body.first_name,
      email: body.email,
      last_name: body.last_name,
    });
    return res.status(201).json(result);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
});
router.get("/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const result = await user.findOne({ roll_no: id });
    if (result) return res.status(200).json(result);
    else return res.status(404).json({ msg: "No such rollno." });
  } catch (error) {
    return res.status(500).json({ msg: id });
  }
});
router.get("/", async (req, res) => {
  try {
    const result = await user.find({});
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({
      msg: "Internal Server Error",
    });
  }
});
router.patch("/:id", async (req, res) => {
  const id = req.params.id;
  const body = req.body;
  try {
    const result = await user.findOneAndUpdate(
      { roll_no: id },
      {
        first_name: body.first_name,
        last_name: body.last_name,
        email: body.email,
      },
      { returnDocument: "after" },
    );
    if (result) return res.status(200).json(result);
    else return res.status(404).json({ msg: "user not exist" });
  } catch (error) {
    return res.status(500).json("Wont Update!");
  }
});
router.delete("/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const result = await user.findOneAndDelete({ roll_no: id });
    if (result) return res.status(200).json({ msg: "del" });
    else return res.status(404).json({ msg: "write correct roll_no" });
  } catch (error) {
    return res.status(500).json({ msg: error.message });
  }
});
module.exports = router;
