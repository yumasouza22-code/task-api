import "dotenv/config";

const configApp = {
  app: {
    port: process.env.PORT,
    mongoUri: process.env.MONGO_URI
  }
}

export default configApp;