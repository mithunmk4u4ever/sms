const express = require("express");
const {
  createCourse,
  getCourses,
  getCourseById
} = require("../controllers/courseController.js");
const checkPermission = require("../middlewares/checkPermission.js");
const { assignFacultyToCourse } = require("../controllers/courseController.js");

const router = express.Router();

router.post("/", createCourse);
router.get("/", getCourses);
router.get("/:id", getCourseById);
router.post(
  "/assign-faculty",
  checkPermission("assign_faculty"),
  assignFacultyToCourse
);

module.exports= router;
