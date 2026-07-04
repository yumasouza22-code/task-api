import configApp from "./configApp.js";
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(configApp.app.mongoUri);
    console.log("Conexão com o MongoDB estabelecida com sucesso!");
  } catch (error) {
    console.error("Erro ao conectar com o MongoDB: ", error.message);
    process.exit(1);
  }
}

export default connectDB;

mongoose.connection.on("connected", () => {
  console.log("Mongoose conectado ao DB.")
});

mongoose.connection.on("error", (err) => {
  console.log("Erro na conexão Mongoose: ", err)
});

mongoose.connection.on("disconnected", () => {
  console.log("Mongoose desconectado.")
});