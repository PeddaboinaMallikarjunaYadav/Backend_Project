import express from "express";
import db from "../db.js";

const router = express.Router();

// Get all todos for logged-in users
router.get("/", (req, res) => {
  const getTodos = db.prepare(`SELECT * FROM todos WHERE user_id=?`);
  const todos = getTodos.all(req.userID);
  res.json(todos);
});

// Posting a todo for logged-in users
router.post("/", (req, res) => {});

// Updating a todo for a logges-in user
// Dynamic routing
router.put("/:id", (req, res) => {});

//Deleting a todo

router.delete("/:id", (req, res) => {});

export default router;
