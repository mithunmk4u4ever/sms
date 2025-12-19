import Course from "../models/Course.js";
import User from "../models/User.js";


export const createCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate("faculty", "name email");
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate("faculty");
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const assignFacultyToCourse = async (req, res) => {
  const { courseId, facultyIds } = req.body;

  await Course.findByIdAndUpdate(courseId, {
    $addToSet: { faculty: { $each: facultyIds } }
  });

  await User.updateMany(
    { _id: { $in: facultyIds } },
    { $addToSet: { courses: courseId } }
  );

  res.json({ message: "Faculty assigned successfully" });
};
