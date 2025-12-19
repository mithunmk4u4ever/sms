const Student = require('../models/Student');

// create enquiry
exports.createEnquiry = async (req, res) => {
  try {
    const { name, phone, email, dob, address, parent, source, notes } = req.body;
    const student = await Student.create({
      personalInfo: { name, phone, email, dob, address, parent },
      enquiry: { bdoId: req.user._id, notes, source, status: 'enquiry' }
    });
    res.status(201).json(student);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

// convert to admission
exports.admitStudent = async (req, res) => {
  try {
    const studentId = req.params.id;
    const { courseName, batch, startDate, durationMonths, approvedFee, installments } = req.body;

    const student = await Student.findById(studentId);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    student.enquiry.status = 'admitted';
    student.admission = {
      courseName, batch, startDate, durationMonths,
      approvedFee,
      admittedOn: new Date()
    };

    // set base fee and optional installments
    student.payments.baseFee = approvedFee;
    student.payments.installments = (installments || []).map(i => ({
      amount: i.amount, dueDate: i.dueDate
    }));

    await student.save();
    res.json(student);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

// add payment (BDO or Admin)
exports.addPayment = async (req, res) => {
  try {
    const { amount, mode, receiptNo } = req.body;
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    student.payments.receipts.push({
      amount, paidOn: new Date(), mode, receiptNo, paidBy: req.user._id
    });

    // mark installments if matched
    for (let inst of student.payments.installments) {
      if (!inst.paid && amount >= inst.amount) {
        inst.paid = true; inst.paidOn = new Date();
        break;
      }
    }

    await student.save();
    res.json(student);
  } catch (err) { res.status(400).json({ message: err.message }); }
};
