import mongoose from "mongoose";

const facultySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
  },
  designation: {
    type: String,
    required: [true, "Designation is required"],
  },
  department: {
    type: String,
    required: [true, "Department is required"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    lowercase: true,
    trim: true,
  },
  phone: {
    type: String,
  },
  bio: {
    type: String,
  },
  research: {
    type: String,
  },
  photo: {
    type: String,
  },
  publicId: {
    type: String, // Cloudinary public ID for deletion
  },
  personalWebpage: {
    type: String,
  }
}, {
  timestamps: true,
});

const Faculty = mongoose.model("Faculty", facultySchema);

export default Faculty;
