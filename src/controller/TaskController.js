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

  static update = async (req, res) => {
    const id = req.params.id;
    try {
      const getId = await Task.findById(id);

      if (!getId) {
        return res.status(404).send({message: "O id da tarefa não foi encontrado."});
      }
      await Task.findByIdAndUpdate(id, req.body);
      return res.status(200).send({message: "Tarefa atualizada com sucesso."});
    } catch (error) {
      console.error("Erro ao atualiza as tarefa: ", error.message);
      process.exit(1)
    }
  }
  
}

export default TaskController