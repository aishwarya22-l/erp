import express from "express";
import cors from "cors";
import { initDatabase } from "./initDb.js";
import router from "./routes/auth.js";
const app = express();

app.use(cors());
app.use(express.json());

initDatabase();

app.get("/", (req, res) => {
  res.send("ERP Backend Running 🚀");
});
app.use("/api/auth", router);
app.listen(5000, () => {
  console.log("Server running on port 5000");
});