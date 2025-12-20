const mongoose = require("mongoose");

const designationSchema = new mongoose.Schema(
  {
    designation: {
      type: String,
      required: true
    },
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true
    }
  },
  { timestamps: true }
);

module.exports=mongoose.model("Designation", designationSchema);
