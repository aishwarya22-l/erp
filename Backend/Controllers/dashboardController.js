import db from "../Config/db.js";

export const getDashboardSummary = async (req, res) => {
  try {
    const [[employeeCount]] = await db.query("SELECT COUNT(*) AS totalEmployees FROM employees");
    const [[orderCount]] = await db.query("SELECT COUNT(*) AS totalOrders FROM orders");
    const [[taskCount]] = await db.query("SELECT COUNT(*) AS totalTasks FROM tasks");
    const [[revenueResult]] = await db.query(
      "SELECT IFNULL(SUM(amount), 0) AS totalRevenue FROM finance WHERE type = 'income'"
    );
    const [[expenseResult]] = await db.query(
      "SELECT IFNULL(SUM(amount), 0) AS totalExpense FROM finance WHERE type = 'expense'"
    );
    const [[stockResult]] = await db.query("SELECT IFNULL(SUM(quantity), 0) AS totalStock FROM inventory");
    const [[profitResult]] = await db.query(
      "SELECT IFNULL(SUM(CASE WHEN type = 'income' THEN amount WHEN type = 'expense' THEN -amount ELSE 0 END), 0) AS profit FROM finance"
    );
    const [revenueRows] = await db.query(
      "SELECT type, IFNULL(SUM(amount), 0) AS amount FROM finance GROUP BY type"
    );
    const [taskRows] = await db.query(
      "SELECT status, COUNT(*) AS count FROM tasks GROUP BY status"
    );

    const revenueChart = revenueRows.map((row) => ({
      type: row.type,
      amount: Number(row.amount),
    }));

    const taskChart = [
      { status: "pending", count: 0 },
      { status: "in-progress", count: 0 },
      { status: "completed", count: 0 },
    ].map((item) => {
      const found = taskRows.find((row) => row.status === item.status);
      return { status: item.status, count: found ? Number(found.count) : 0 };
    });

    res.json({
      totalEmployees: employeeCount.totalEmployees,
      totalOrders: orderCount.totalOrders,
      totalTasks: taskCount.totalTasks,
      totalRevenue: Number(revenueResult.totalRevenue),
      totalExpense: Number(expenseResult.totalExpense),
      totalStock: Number(stockResult.totalStock),
      profit: Number(profitResult.profit),
      revenueChart,
      taskChart,
    });
  } catch (error) {
    console.error("Dashboard summary error", error);
    res.status(500).json({ error: "Failed to load dashboard summary" });
  }
};
