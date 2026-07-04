import express from "express";
import TaskController from "../controller/TaskController.js";

const routes = express.Router();

routes.post("/tasks", TaskController.register);
routes.get("/tasks", TaskController.findAll);
routes.put("/tasks/:id", TaskController.update);
routes.delete("/tasks/:id", TaskController.delete);

export default routes;