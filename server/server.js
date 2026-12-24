// Starts the backend and defines the API.
import express from "express";
import mongoose from "mongoose";
import Subject from "./Subject.js";
import { calculateAttendance } from "./attendance.js";
import { validateSubject } from "./validate.js";

const PORT = process.env.PORT || 5001;
const MONGO_URL =
  process.env.MONGO_URL || "mongodb://127.0.0.1:27017/attendance-planner";

const app = express();
app.use(express.json()); // lets us read JSON from req.body

// Adds the calculated result to a subject before sending it to the frontend.
function addResult(subject) {
  const result = calculateAttendance(
    subject.attended,
    subject.total,
    subject.minimum
  );
  return { ...subject.toObject(), result };
}

// Get all subjects
app.get("/api/subjects", async (req, res) => {
  const subjects = await Subject.find();
  res.json(subjects.map(addResult));
});

// Add a subject
app.post("/api/subjects", async (req, res) => {
  const data = req.body || {};
  const error = validateSubject(data);
  if (error) return res.status(400).json({ error });

  const { name, attended, total, minimum } = data;
  const subject = await Subject.create({ name, attended, total, minimum });
  res.status(201).json(addResult(subject));
});

// Edit a subject
app.put("/api/subjects/:id", async (req, res) => {
  const data = req.body || {};
  const error = validateSubject(data);
  if (error) return res.status(400).json({ error });

  const { name, attended, total, minimum } = data;
  const subject = await Subject.findByIdAndUpdate(
    req.params.id,
    { name, attended, total, minimum },
    { returnDocument: "after" } // give us the updated subject, not the old one
  );
  if (!subject) return res.status(404).json({ error: "Subject not found" });
  res.json(addResult(subject));
});

// Delete a subject
app.delete("/api/subjects/:id", async (req, res) => {
  const subject = await Subject.findByIdAndDelete(req.params.id);
  if (!subject) return res.status(404).json({ error: "Subject not found" });
  res.json({ message: "Subject deleted" });
});

// Mark one class as present or absent
app.post("/api/subjects/:id/attendance", async (req, res) => {
  const { present } = req.body || {};
  if (typeof present !== "boolean") {
    return res.status(400).json({ error: "Present must be true or false" });
  }

  const subject = await Subject.findByIdAndUpdate(
    req.params.id,
    {
      $inc: { total: 1, attended: present ? 1 : 0 }, // $inc = increase by
      $push: { history: { date: new Date(), present } }, // $push = add to array
    },
    { returnDocument: "after" }
  );
  if (!subject) return res.status(404).json({ error: "Subject not found" });
  res.json(addResult(subject));
});

// Any error thrown in the routes above ends up here.
app.use((err, req, res, next) => {
  if (err.name === "CastError") {
    return res.status(400).json({ error: "Invalid subject id" });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON" });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server" });
});

// Connect to the database first, then start accepting requests.
try {
  await mongoose.connect(MONGO_URL, { serverSelectionTimeoutMS: 5000 });
  console.log("Connected to MongoDB");
  app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));
} catch (err) {
  console.error("Could not connect to MongoDB:", err.message);
  process.exit(1);
}
