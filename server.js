import configApp from "./src/config/configApp.js";
import app from "./src/app.js";

app.listen(configApp.app.port, () => {
  console.log(`Servidor rodando na porta ${configApp.app.port}`);
});