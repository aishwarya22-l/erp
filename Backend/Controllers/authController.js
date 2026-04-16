import db from "../Config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

// REGISTER
export const registerUser = async (req, res) => {
  const { name, email, password, role = "employee" } = req.body;

  try {
    db.query(
      "SELECT * FROM users WHERE email=?",
      [email],
      async (err, result) => {
        if (err) return res.status(500).send(err);

        if (result.length > 0) {
          return res.status(409).json({ error: "User already exists" });
        }

        const hash = await bcrypt.hash(password, 10);

        db.query(
          "INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)",
          [name, email, hash, role],
          (err) => {
            if (err) return res.status(500).send(err);
            res.status(201).json({ message: "User registered" });
          }
        );
      }
    );
  } catch (error) {
    res.status(500).send(error);
  }
};

// LOGIN
export const loginUser = (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, result) => {
      if (err) return res.status(500).send(err);

      if (result.length === 0) {
        return res.status(404).json({ error: "User not found" });
      }

      const valid = await bcrypt.compare(
        password,
        result[0].password
      );

      if (!valid) return res.status(401).json({ error: "Invalid password" });

      // ✅ remove password from response
      const { password: _password, ...user } = result[0];

      // ✅ NO TOKEN
      res.json({
        message: "Login successful",
        user,
      });
    }
  );
};