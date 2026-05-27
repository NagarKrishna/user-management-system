const express = require("express");
const router = express.Router();
const User = require("../models/User");
const basicAuth = require("basic-auth");


// Authentication Middleware
const auth = (req, res, next) => {
  const user = basicAuth(req);

  if (!user || user.name !== "admin" || user.pass !== "1234") {
    return res.status(401).json({
      message: "Unauthorized"
    });
  }

  next();
};


// CREATE USER
router.post("/", auth, async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json(user);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});


// GET ALL USERS
router.get("/", auth, async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});


// UPDATE USER
router.put("/:id", auth, async (req, res) => {
  try {

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedUser);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});


// DELETE USER
router.delete("/:id", auth, async (req, res) => {
  try {

    await User.findByIdAndDelete(req.params.id);

    res.json({
      message: "User deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});


module.exports = router;