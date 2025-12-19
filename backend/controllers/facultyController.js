const Student = require('../models/Student');

// faculty accepts student
exports.acceptStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Not found' });

    student.faculty.assignedFacultyId = req.user._id;
    student.faculty.accepted = true;
    student.faculty.acceptedOn = new Date();
    await student.save();
    res.json(student);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

// mark attendance (single day)
exports.markAttendance = async (req, res) => {
  try {
    const { date, status } = req.body; // date optional -> default today
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Not found' });
    student.attendance.push({ date: date ? new Date(date) : new Date(), status });
    await student.save();
    res.json(student.attendance);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

// add seminar/exam or weekly note
exports.addSeminar = async (req, res) => {
  try {
    const { date, topic, score } = req.body;
    const student = await Student.findById(req.params.id);
    student.progress.seminars.push({ date, topic, score });
    await student.save();
    res.json(student.progress.seminars);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

exports.addProjectReview = async (req, res) => {
  try {
    const { projectKey = 'project1', reviewerRole, remarks, score } = req.body;
    const student = await Student.findById(req.params.id);
    const review = {
      reviewerRole, reviewerId: req.user._id, date: new Date(), remarks, score
    };
    student.progress[projectKey].reviews.push(review);
    await student.save();
    res.json(student.progress[projectKey]);
  } catch (err) { res.status(400).json({ message: err.message }); }
};
