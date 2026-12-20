
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./database");
const contactRoutes = require("./routes/contactRoutes");

// Load environment variables
dotenv.config();

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Basic test route
app.get("/", (req, res) => {
    res.send("Contact List API is running!");
});

app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok", db: "connected" });
});

// Register contact routes
app.use("/contacts", contactRoutes);

// Start server after database connection
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Unable to start server:", error.message);
        process.exit(1);
    }
};

startServer();
