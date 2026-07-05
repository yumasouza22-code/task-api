import mongoose from "mongoose";
const { Schema } = mongoose;

const taskSchema = new Schema({
  title: {
    type: String,
    required: [true, "O título é de preenchimento obrigatório."],
    unique: [true, "Já existe uma tarefa com esse título."],
    trim: true,
    minlength: [3, "O título precisa ter pelos menos três caracteres."]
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