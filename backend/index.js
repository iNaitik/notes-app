import express from "express";
import notesRouter from "./routes/notes.js";
import errorHandler from "./middleware/error.js";
import cors from "cors";
import eventsRouter from "./routes/events.js";

const app = express(); // Create an instance of the Express application
const PORT = 3000;// Define the port number for the server to listen on

app.use(cors({
    origin: "http://localhost:5173"
})); // Enable Cross-Origin Resource Sharing (CORS)

// Logging middleware
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

// JSON parsing middleware
app.use(express.json());

// Root endpoint
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to the Notes App API!"
    });
});

// Test error endpoint
app.get("/test-error", (req, res) => {
    throw new Error("Something went wrong");
});

// Use the notes router for all routes starting with /notes
app.use("/notes", notesRouter);
// Use the events router for all routes starting with /events
app.use("/events",eventsRouter)

// 404 handler for undefined routes
app.use((req, res) => {
    res.status(404).json({
        error: "Route not found"
    });
});

// Error handling middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});