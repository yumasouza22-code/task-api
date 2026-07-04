import mongoose from "mongoose";
const { Schema } = mongoose;

const taskSchema = new Schema({
  id: String,
  title: String,
  description: String,
  completed_at: Date,
  created_at: { type: Date, default: Date.now },
  updated_at: Date
});

const tasks = mongoose.model("task", taskSchema);

export default tasks;