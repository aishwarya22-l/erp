import express from "express";
import cors from "cors";
import { initDatabase } from "./initDb.js";

const app = express();

app.use(cors());
app.use(express.json());

initDatabase();

app.get("/", (req, res) => {
  res.send("ERP Backend Running 🚀");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});