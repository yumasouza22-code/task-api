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
    const body = req.body;
    try {
      const getId = await Task.findById(id);

      if (!getId) {
        return res.status(404).send({message: "O id da tarefa não foi encontrado."});
      }

      body.updated_at = Date.now();

      await Task.findByIdAndUpdate(id, body, { new: true });
      return res.status(200).send({message: "Tarefa atualizada com sucesso."});
    } catch (error) {
      console.error("Erro ao atualizar a tarefa: ", error.message);
      process.exit(1)
    }
  };

  static delete = async (req, res) => {
    const id = req.params.id;
    try {
      const getId = await Task.findById(id);

      if (!getId) {
        return res.status(404).send({message: "O id da tarefa não foi encontrado."});
      }
      await Task.findByIdAndDelete(id);
      return res.status(200).send({message: "Tarefa deletada com sucesso."});
    } catch (error) {
      console.error("Erro ao deletar a tarefa: ", error.message);
      process.exit(1)
    }
  };
  
}

export default TaskController