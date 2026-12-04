const dotenv = require("dotenv");
const express = require("express");
const cors = require("cors");

dotenv.config();

const app = express();
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:5173",
  "https://taskflow-frontend-bandana.vercel.app",
  process.env.FRONTEND_URL?.replace(/\/$/, ""),
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    name: "TaskFlow API",
    message: "TaskFlow backend is live. Use /health to check service status.",
    documentation: "https://github.com/bandanasatpathy/taskflow-mern",
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "TaskFlow API is running",
  });
});

const connectDB = require("./config/db");
connectDB();

const authRoutes = require("./src/routes/auth.route");
const taskRoutes = require("./src/routes/task.route");
const userRoutes = require("./src/routes/user.routes");
const taskCommentRoutes = require("./src/routes/taskComment.route");
const projectRoutes = require("./src/routes/project.route");

app.use("/auth", authRoutes);
app.use("/auth/projects", projectRoutes);
app.use("/auth/tasks", taskRoutes);
app.use("/auth/users", userRoutes);
app.use("/auth/taskComments", taskCommentRoutes);

const PORT = process.env.PORT || 4000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
