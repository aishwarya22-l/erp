import express from "express";
import cors from "cors";
import { initDatabase } from "./initDb.js";
import authRouter from "./routes/auth.js";
import employeeRouter from "./routes/employees.js";
import financeRouter from "./routes/finance.js";
import vendorRouter from "./routes/vendors.js";
import orderRouter from "./routes/orders.js";
import inventoryRouter from "./routes/inventory.js";
import taskRouter from "./routes/tasks.js";
import dashboardRouter from "./routes/dashboard.js";
import departmentRouter from "./routes/departments.js";
import roleRouter from "./routes/roles.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("ERP Backend Running 🚀");
});

app.use("/api/auth", authRouter);
app.use("/api/employees", employeeRouter);
app.use("/api/finance", financeRouter);
app.use("/api/vendors", vendorRouter);
app.use("/api/orders", orderRouter);
app.use("/api/inventory", inventoryRouter);
app.use("/api/tasks", taskRouter);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/departments", departmentRouter);
app.use("/api/roles", roleRouter);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await initDatabase();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Failed to start server", error);
  process.exit(1);
});
