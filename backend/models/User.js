const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, sparse: true },
  phone: { type: String, unique: true, sparse: true },
  password: { type: String },
  role: { type: String, enum: ['superadmin','admin','md','bdo','faculty','student'], required: true },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Department"
  },

  designation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Designation"
  },

  permissions: [String],

  courses: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course"
    }
  ],
  createdAt: { type: Date, default: Date.now }
});

// hash password
UserSchema.pre('save', async function(next){
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

UserSchema.methods.comparePassword = function(candidate){
  return bcrypt.compare(candidate, this.password);
};

module.exports = mongoose.model('User', UserSchema);
