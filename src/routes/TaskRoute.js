import express from "express";
import TaskController from "../controller/TaskController.js";

const routes = express.Router();

routes.post("/tasks", TaskController.register);
routes.get("/tasks", TaskController.findAll);
routes.get("/tasks/:title", TaskController.findByTitle);
routes.patch("/tasks/completed/:id", TaskController.completed_at)
routes.put("/tasks/:id", TaskController.update);
routes.delete("/tasks/:id", TaskController.delete);

export default routes;