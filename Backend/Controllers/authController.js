import db from "../Config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const SECRET = "secretkey";

// REGISTER
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    db.query(
      "SELECT * FROM users WHERE email=?",
      [email],
      async (err, result) => {
        if (err) return res.status(500).send(err);

        if (result.length > 0) {
          return res.send("User already exists");
        }

        const hash = await bcrypt.hash(password, 10);

        db.query(
          "INSERT INTO users (name,email,password) VALUES (?,?,?)",
          [name, email, hash],
          (err) => {
            if (err) return res.status(500).send(err);
            res.send("User registered");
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
        return res.send("User not found");
      }

      const valid = await bcrypt.compare(
        password,
        result[0].password
      );

      if (!valid) return res.send("Invalid password");

      const token = jwt.sign({ id: result[0].id }, SECRET);

      res.json({
        message: "Login successful",
        token,
        user: result[0],
      });
    }
  );
};