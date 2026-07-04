import Task from "../model/Task.js";

class TaskController {
  
  static register = async (req, res) => {
    try {
      const newTask = new Task(req.body);
      const result = await newTask.save();
      return res.status(201).json(result);
    } catch (error) {
      console.error("Erro ao cadastrar a tarefa: ", error.message);
      process.exit(1)
    }
  };

  static findAll = async (req, res) => {
    try {
      const result = await Task.find({});
      return res.status(200).json(result);
    } catch (error) {
      console.error("Erro ao listar as tarefa: ", error.message);
      process.exit(1)
    }
  };
  
}

export default TaskController