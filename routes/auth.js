const express = require("express");
const router = express.Router();
const User = require("../models/User");

// GET /register
router.get("/register", (req, res) => {
  res.render("auth/register");
});

// POST /register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, gender, number } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      req.flash("error", "Email already registered.");
      return res.redirect("/register");
    }

    const user = new User({ name, email, password, gender, number });
    await user.save();

    req.session.userId = user._id;
    req.session.user = { name: user.name, email: user.email };

    req.flash("success", `Welcome, ${user.name}!`);
    res.redirect("/courses");
  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/register");
  }
});

// GET /login
router.get("/login", (req, res) => {
  res.render("auth/login");
});

// POST /login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      req.flash("error", "Invalid email or password.");
      return res.redirect("/login");
    }

    const match = await user.comparePassword(password);
    if (!match) {
      req.flash("error", "Invalid email or password.");
      return res.redirect("/login");
    }

    req.session.userId = user._id;
    req.session.user = { name: user.name, email: user.email };

    req.flash("success", `Welcome back, ${user.name}!`);
    res.redirect("/courses");
  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/login");
  }
});

// GET /logout
router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
});

module.exports = router;
