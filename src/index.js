import express from "express";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import authRouters from "./routes/auth.routes.js";
import todosRouters from "./routes/todo.routes.js";
import authMiddleware from "./middleware/auth.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Get the file path from the URL of the current module
const __filename = fileURLToPath(import.meta.url); //import.meta.url will give the file name

//Get the directory name
const __dirname = dirname(__filename);

// Middleware
app.use(express.json());
// Serves the HTML file from public and tells express to serve all files from public folder as static
app.use(express.static(path.join(__dirname, "../public")));

// Serving the HTML file from public dir
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Routers
app.use("/auth", authRouters);
app.use("/todos", authMiddleware, todosRouters);

app.listen(PORT, () => {
  console.log(`The server is running on http://localhost:${PORT}`);
});
