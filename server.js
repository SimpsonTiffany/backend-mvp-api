require("dotenv").config();
const express = require("express");
const { sequelize } = require("./models");

const userRoutes = require("./routes/users");
const projectRoutes = require("./routes/projects");
const taskRoutes = require("./routes/tasks");


const app = express();
const PORT = process.env.PORT || 3000;

// Body parsing middleware
app.use(express.json());

// Simple request logger
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Health check
app.get("/", (req, res) => {
    res.json({ message: "Backend MVP API running" });
});

// Register routes
app.use("/users", userRoutes);
app.use("/projects", projectRoutes);
app.use("/tasks", taskRoutes);

// Global error handler
app.use((err, req, res, next) => {
    console.error("ERROR:", err.message);
    res.status(500).json({ error: err.message });
});

// Connect to DB & start server
sequelize
    .authenticate()
    .then(() => {
        console.log("Database connected");
        app.listen(PORT, () =>
            console.log(`Server running at http://localhost:${PORT}`)
        );
    })
    .catch((err) => console.error("Unable to connect to database:", err));

module.exports = app;

