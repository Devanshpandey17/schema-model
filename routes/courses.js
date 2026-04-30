const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const Course = require("../models/Course");
const { isLoggedIn } = require("../middleware");

// Multer config for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "public/uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// Ensure uploads folder exists
const fs = require("fs");
if (!fs.existsSync("public/uploads")) fs.mkdirSync("public/uploads", { recursive: true });

// GET /courses — list all
router.get("/courses", async (req, res) => {
  try {
    const courses = await Course.find();
    res.render("courses/index", { courses });
  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/");
  }
});

// GET /course/new — new course form
router.get("/course/new", isLoggedIn, (req, res) => {
  res.render("courses/new");
});

// POST /courses — create course
router.post("/courses", isLoggedIn, upload.single("image"), async (req, res) => {
  try {
    const { courseName, price, duration, courseStartDate } = req.body;
    const image = req.file ? "/uploads/" + req.file.filename : "";

    if (!image) {
      req.flash("error", "Please upload an image.");
      return res.redirect("/course/new");
    }

    const course = new Course({ courseName, price, image, duration, courseStartDate });
    await course.save();

    req.flash("success", "Course created successfully!");
    res.redirect("/courses");
  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/course/new");
  }
});

// GET /courses/:id — show single course
router.get("/courses/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      req.flash("error", "Course not found.");
      return res.redirect("/courses");
    }
    res.render("courses/show", { course });
  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/courses");
  }
});

// GET /courses/:id/edit — edit form
router.get("/courses/:id/edit", isLoggedIn, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      req.flash("error", "Course not found.");
      return res.redirect("/courses");
    }
    res.render("courses/edit", { course });
  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/courses");
  }
});

// PUT /courses/:id — update course (courseName cannot be changed)
router.put("/courses/:id", isLoggedIn, upload.single("image"), async (req, res) => {
  try {
    const { price, duration, courseStartDate } = req.body;
    const updateData = { price, duration, courseStartDate };

    if (req.file) {
      updateData.image = "/uploads/" + req.file.filename;
    }

    await Course.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
    req.flash("success", "Course updated successfully!");
    res.redirect(`/courses/${req.params.id}`);
  } catch (err) {
    req.flash("error", err.message);
    res.redirect(`/courses/${req.params.id}/edit`);
  }
});

// DELETE /courses/:id/delete — delete course
router.delete("/courses/:id/delete", isLoggedIn, async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    req.flash("success", "Course deleted.");
    res.redirect("/courses");
  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/courses");
  }
});

module.exports = router;
