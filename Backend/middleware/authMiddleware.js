export const authMiddleware = (req, res, next) => {
  const userId = req.headers["x-user-id"];
  const role = req.headers["x-user-role"];
  const name = req.headers["x-user-name"];
  const email = req.headers["x-user-email"];

  // ✅ If headers exist → use them
  if (userId && role) {
    req.user = {
      id: Number(userId),
      role: role.toLowerCase(),
      name: name || "Guest",
      email: email || "",
    };
  } else {
    // ⚠️ fallback (for testing / development)
    console.log("⚠️ No headers → using default user");

    req.user = {
      id: 1,
      role: "admin", // change to test different roles
      name: "Test User",
      email: "test@test.com",
    };
  }

  next();
};