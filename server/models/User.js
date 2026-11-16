import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  college: String, course: String, branch: String, semester: Number, graduationYear: Number
}, { timestamps: true });
export default mongoose.model("User", userSchema);