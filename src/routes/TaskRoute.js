import express from "express";
import TaskController from "../controller/TaskController.js";

const routes = express.Router();

routes.post("/tasks", TaskController.register);

export default routes;