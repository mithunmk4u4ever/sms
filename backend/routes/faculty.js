const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/auth');
const { authorizeRoles } = require('../middlewares/roles');
const faculty = require('../controllers/facultyController');

router.use(protect, authorizeRoles('faculty','admin'));
router.post('/:id/accept', faculty.acceptStudent);
router.post('/:id/attendance', faculty.markAttendance);
router.post('/:id/seminar', faculty.addSeminar);
router.post('/:id/project-review', faculty.addProjectReview);

module.exports = router;
