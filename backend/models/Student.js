const mongoose = require('mongoose');

const InstallmentSchema = new mongoose.Schema({
  amount: Number,
  dueDate: Date,
  paid: { type: Boolean, default: false },
  paidOn: Date,
  receiptId: String
});

const SeminarSchema = new mongoose.Schema({
  date: Date,
  topic: String,
  score: Number
});

const ExamSchema = new mongoose.Schema({
  date: Date,
  score: Number
});

const ReviewSchema = new mongoose.Schema({
  reviewerRole: String, // faculty/admin/placement/technical-head
  reviewerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: Date,
  remarks: String,
  score: Number
});

const AttendanceSchema = new mongoose.Schema({
  date: Date,
  status: { type: String, enum: ['Present','Absent','Leave','Late'], default: 'Present' }
});

const StudentSchema = new mongoose.Schema({
  personalInfo: {
    name: String,
    phone: { type: String, required: true },
    email: String,
    dob: Date,
    address: String,
    parent: {
      name: String,
      phone: String,
      relation: String
    }
  },

  enquiry: {
    bdoId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, enum: ['enquiry','follow-up','not-interested','admitted'], default: 'enquiry' },
    source: String,
    notes: String,
    createdAt: { type: Date, default: Date.now }
  },

  admission: {
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' }, // optional separate course collection
    courseName: String,
    batch: String,
    startDate: Date,
    durationMonths: Number,
    approvedFee: Number,
    feeChangedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    feeChangeReason: String,
    admittedOn: Date
  },

  payments: {
    baseFee: Number,
    installments: [InstallmentSchema],
    receipts: [{
      amount: Number,
      paidOn: Date,
      mode: String, // cash/online
      receiptNo: String,
      paidBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
    }]
  },

  faculty: {
    assignedFacultyId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    accepted: { type: Boolean, default: false },
    acceptedOn: Date
  },

  attendance: [AttendanceSchema],

  progress: {
    weeklyNotes: [{ date: Date, note: String }],
    seminars: [SeminarSchema],
    exams: [ExamSchema],
    project1: {
      name: String,
      reviews: [ReviewSchema]
    },
    mainProject: {
      name: String,
      reviews: [ReviewSchema],
      finalReview: {
        adminScore: Number,
        placementScore: Number,
        technicalHeadScore: Number,
        facultyScore: Number
      }
    }
  },

  certificate: {
    issued: { type: Boolean, default: false },
    certificateId: String,
    issuedDate: Date,
    signedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    pdfUrl: String
  },

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Student', StudentSchema);
