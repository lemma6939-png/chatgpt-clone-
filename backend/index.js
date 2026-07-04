import cors from "cors";
import "dotenv/config";
import express from "express";
import db from "./db/db.config.js";
import mainRouter from "./source/api/main.routes.js";
import errorHandler from "./source/middleware/error.handler.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", mainRouter);

app.post("/api/connections", (req, res) => {
  res.send("post method called");
});

app.get("/api/connections", (req, res) => {
  res.send("get method called");
});

app.use(errorHandler);

async function startserver() {
  try {
    const connection = await db.getConnection();

    connection.release();

    console.log("db is connected");

    app.listen(3000, (error) => {
      if (error) {
        throw error;
      }

      console.log("Server is running on port http://localhost:3000");
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
}

startserver();
