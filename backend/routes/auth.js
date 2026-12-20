// Login routes (same as tutorial from Module 7)
const express = require("express");
const router = express.Router();
const jwt = require("jwt-simple");
const crypto = require("crypto");
const User = require("../models/user");
const HashedUser = require("../models/hashedUser");
const { requireLogin, requireTeacher } = require("../handlers/auth");
const hashPassword = (pw) =>
  crypto.createHash("sha256").update(pw).digest("hex");

// auth login
router.post("/auth", async (req, res) => {
  const { username, password, dbMode, passwordCheck } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "Must enter username and password " });
  }
  try {
    if (
      passwordCheck &&
      (typeof username !== "string" || typeof password !== "string")
    ) {
      return res.status(400).json({ error: "Invalid input types" });
    }

    const providedPassword =
      dbMode === "hashed" && typeof password === "string"
        ? hashPassword(password)
        : password; //hashes the password if dbMode is hashed, otherwise uses plaintext password

    const TargetModel = dbMode === "hashed" ? HashedUser : User;

    if (passwordCheck) {
      if (typeof username !== "string" || typeof password !== "string") {
        return res.status(400).json({ error: "Invalid input types" });
      } //checks if username and password are strings

      const user = await TargetModel.findOne({ username: username });

      if (!user || user.password !== providedPassword) {
        //checks if password matches both value and datatype from the database
        return res.status(401).json({ error: "Invalid username or password" });
      }

      const token = jwt.encode(
        { username: user.username, role: user.role },
        process.env.JWT_SECRET,
      );

      res.json({
        username: user.username,
        role: user.role,
        token: token,
        auth: 1,
      });
    } else {
      //checks if password matches only the value from the database, not the datatype

      const user = await TargetModel.findOne({
        username: username,
        password: providedPassword,
      }); //filters the user by username and password, but does not check the datatype of the password
      if (!user) {
        //checks if password matches both value and datatype from the database
        return res.status(401).json({ error: "Invalid username or password" });
      }

      const token = jwt.encode(
        { username: user.username, role: user.role },
        process.env.JWT_SECRET,
      );

      res.json({
        username: user.username,
        role: user.role,
        token: token,
        auth: 1,
      });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/status", requireLogin, (req, res) => {
  res.json(req.user);
});

router.post("/user", requireLogin, requireTeacher, async (req, res) => {
  if (!req.body.username || !req.body.password || !req.body.role) {
    return res.status(400).json({ error: "Missing username, password, role" });
  }
  const newUser = new User({
    username: req.body.username,
    password: req.body.password,
    role: req.body.role,
  });
  try {
    await newUser.save();
    res.sendStatus(201);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/register/student", async (req, res) => {
  if (!req.body.username || !req.body.password) {
    return res.status(400).json({ error: "Missing username or password" });
  }
  const newUser = new User({
    username: req.body.username,
    password: req.body.password,
    role: "student",
  });
  try {
    await newUser.save();
    res.sendStatus(201);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: "Username already taken" });
    }
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
