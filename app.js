import express from "express";
import dotenv from "dotenv";
import connectMongoDb from "./connectMongoDb.js";
import connectMySql from "./connectMySql.js";
import { router } from "./routes/studentRoutes.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

connectMongoDb();
await connectMySql();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Assignment 13 API is running",
    routes: {
      create: "POST /api/students",
      readAll: "GET /api/students",
      readOne: "GET /api/students/:id",
      update: "PUT /api/students/:id",
      delete: "DELETE /api/students/:id"
    }
  });
});

app.use("/api/students", router);

app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`);
});
