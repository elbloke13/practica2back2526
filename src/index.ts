import express from "express";
import { connectMongoDB } from "./mongo";
import routerBooks from "./routes";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());
app.use("/api/books", routerBooks);
connectMongoDB()
  .then(() => {
    app.listen(3000, () => console.log("El API de books ha comenzado 🚀"));
  })
  .catch((err) => {
    console.error("❌ Error al conectar con MongoDB:", err);
  });
