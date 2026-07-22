import express from "express";
import dotenv from "dotenv";
import cors from "cors"
import connectDataBase from "./config/db.js";
import itemRoutes from "./routes/itemRoutes.js"

dotenv.config()

const app = express();

app.use(express.json())
app.use(cors())

connectDataBase()

app.use("/api", itemRoutes)

export default app