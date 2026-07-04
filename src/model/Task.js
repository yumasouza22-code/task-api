import mongoose from "mongoose";
const { Schema } = mongoose;

const taskSchema = new Schema({
  title: {
    type: String,
    require: true,
    unique: true,
    trim: true,
    minlength: 3
  },
  description: {
    type: String,
    trim: true,
  },
  completed_at: {
    type: Date,
  },
  created_at: { 
    type: Date, 
    default: () => Date.now(),
    immutable: true,
  },
  updated_at: {
    type: Date, 
    default: () => Date.now(),
  }
});

const Task = mongoose.model("Task", taskSchema);

export default Task;