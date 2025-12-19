import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    courseName: {
      type: String,
      required: true
    },
    duration: {
      type: String,
      required: true
    },
    courseFee: {
      type: Number,
      required: true
    },
    building: {
      type: String
    },
    location: {
      type: String
    },
    faculty: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"   // assuming faculty is a user
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model("Course", courseSchema);
