const Student = require('../models/Student');
const generateCertificate = require('../utils/generateCertificate');

exports.changeFee = async (req, res) => {
  try {
    const { approvedFee, reason } = req.body;
    const student = await Student.findById(req.params.id);
    student.admission.approvedFee = approvedFee;
    student.admission.feeChangeReason = reason;
    student.admission.feeChangedBy = req.user._id;
    await student.save();
    res.json(student);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

exports.issueCertificate = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('faculty.assignedFacultyId');
    // validation: ensure final assessment exists, fee complete, etc. (add as needed)
    if (!student) return res.status(404).json({ message: 'Student not found' });

    const certData = {
      name: student.personalInfo.name,
      course: student.admission.courseName,
      startDate: student.admission.startDate,
      durationMonths: student.admission.durationMonths,
      certificateId: `CERT-${Date.now()}-${student._id.toString().slice(-4)}`,
      issuedBy: req.user.name
    };

    // generate PDF (returns url/path)
    const pdfUrl = await generateCertificate(certData);
    student.certificate = {
      issued: true,
      certificateId: certData.certificateId,
      issuedDate: new Date(),
      signedBy: req.user._id,
      pdfUrl
    };
    await student.save();
    res.json({ certificate: student.certificate });
  } catch (err) { console.error(err); res.status(500).json({ message: err.message }); }
};
