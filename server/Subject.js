// Describes what one subject looks like in MongoDB (similar to a C++ struct).
import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  attended: { type: Number, required: true },
  total: { type: Number, required: true },
  minimum: { type: Number, required: true },

  // One entry is added each time a class is marked present or absent.
  history: [{ date: Date, present: Boolean }],
});

export default mongoose.model("Subject", subjectSchema);
