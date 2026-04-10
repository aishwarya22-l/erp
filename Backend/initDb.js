import db from "./Config/db.js";

export const initDatabase = () => {
  db.query("CREATE DATABASE IF NOT EXISTS erp_system", (err) => {
    if (err) throw err;
    console.log("Database created");

    db.changeUser({ database: "erp_system" }, (err) => {
      if (err) throw err;

      // USERS
      db.query(`
        CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(100),
          email VARCHAR(100) UNIQUE,
          password VARCHAR(255),
          role ENUM('admin','employee') DEFAULT 'employee'
        )
      `);

      // FINANCE
      db.query(`
        CREATE TABLE IF NOT EXISTS finance (
          id INT AUTO_INCREMENT PRIMARY KEY,
          type VARCHAR(50),
          amount DECIMAL(10,2),
          description TEXT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // INVENTORY
      db.query(`
        CREATE TABLE IF NOT EXISTS inventory (
          id INT AUTO_INCREMENT PRIMARY KEY,
          product_name VARCHAR(100),
          quantity INT,
          price DECIMAL(10,2)
        )
      `);

      // HR
      db.query(`
        CREATE TABLE IF NOT EXISTS employees (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(100),
          position VARCHAR(100),
          salary DECIMAL(10,2)
        )
      `);

      // CRM
      db.query(`
        CREATE TABLE IF NOT EXISTS customers (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(100),
          email VARCHAR(100),
          phone VARCHAR(20)
        )
      `);

      // PROJECTS
      db.query(`
        CREATE TABLE IF NOT EXISTS projects (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(100),
          status VARCHAR(50),
          budget DECIMAL(10,2)
        )
      `);

      // MANUFACTURING
      db.query(`
        CREATE TABLE IF NOT EXISTS production (
          id INT AUTO_INCREMENT PRIMARY KEY,
          product_name VARCHAR(100),
          raw_material TEXT,
          status VARCHAR(50)
        )
      `);

      console.log("All tables created");
    });
  });
};

