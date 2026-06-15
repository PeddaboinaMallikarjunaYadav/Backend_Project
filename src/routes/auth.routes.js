import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../db.js";

const router = express.Router();

// Register a new user endpoint /auth/register
// Save the username and encrypted password
router.post("/register", (req, res) => {
  const { username, password } = req.body;
  const hashedPassword = bcrypt.hashSync(password, 8);

  // Save new users and hashed password in db
  try {
    const insertUser = db.prepare(`INSERT INTO users(username, password)
            VALUES (?, ?)
            `);
    const result = insertUser.run(username, hashedPassword);

    // First todo for the new user

    const defaultTodo = `Hello : ) Add Your first todo`;
    const insertTodo = db.prepare(`INSERT INTO todos (user_id, task)
                VALUES (?, ?)`);
    insertTodo.run(result.lastInsertRowid, defaultTodo);

    //Create a token
    const token = jwt.sign(
      { id: result.lastInsertRowid },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "24h" },
    );
    res.json({ token });
  } catch (error) {
    console.log(error.message);
    res.status(503).json({ message: "Internal Server Error" });
  }
});
router.post("/login", (req, res) => {
  // We store the encrypted password in the database and dcrypt the password for login here. By which we can have more security
  const { username, password } = req.body;
  try {
    const getUser = db.prepare("SELECT * FROM users WHERE username=?");
    const user = getUser.get(username);

    // If we cannot find the user with the email or password
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    // IF password is not valid return out the functino
    const passwordIsValid = bcrypt.compareSync(password, user.password);
    if (!passwordIsValid) {
      return res.status(401).json({ message: "Invalid Password" });
    }
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "24h",
    });
    console.log(user);
    return res.json({ token });
  } catch (error) {
    console.log(error.message);
    res.sendStatus(503);
  }
});

export default router;
