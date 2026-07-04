import express from "express";
import connectDB from "./config/database.js";
import routes from "./routes/TaskRoute.js";

const app = express();

connectDB();

app.use(express.json()); 

app.use(routes);

export default app;