// server.js — The main entry point - This is arguably the most important file because it brings your entire backend together.

// Step 1: Import dependencies
// - express: creates your backend server.
// - cors: controls whether browsers allow cross-origin requests.
// - dotenv: loads environment variables.
// - initializeDatabase: creates the required database tables.
// - authRoutes and productRoutes: import the routers we just discussed.
// - pool: imports the PostgreSQL connection pool.

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
// Small observation: pool is imported here but never used. You can remove it from this import.
import pool, { initializeDatabase } from "./config/db.js";

import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";

dotenv.config();
// Step 2: Create the Express application
// express() creates your application instance.
// Think of app as the central manager of your backend. You attach middleware, routes, and other application behavior to it.
const app = express();



// Step 3: Register global middleware
app.use(cors());
app.use(express.json());

// Let's understand each one.
// Middleware	Purpose
// cors()	Allows browser requests from other origins, subject to its configuration.
// express.json()	Parses incoming JSON request bodies into req.body.
// express.static("uploads")	Makes files inside the uploads folder accessible through HTTP.




// Important example:

// Suppose your frontend sends:
// {
//   "name": "Abdullah",
//   "email": "abc@example.com",
//   "password": "12345678"
// }


// express.json() parses that JSON so your controller can access:
// req.body.name
// req.body.email
// req.body.password


// Without this middleware, req.body may be undefined for JSON requests.

// For uploaded images, the browser uses multipart/form-data, which is handled by Multer rather than express.json().

// What does express.static() do?

// Suppose Multer saves an image at:
// uploads/image123.jpg


// Your static middleware makes it accessible at:
// http://localhost:5000/uploads/image123.jpg


// This is how your frontend can display uploaded product images.
app.use("/uploads", express.static("uploads"));


// Step 4: Register routes
// This is where the main server connects the route files to the application.
// Notice how Express combines the base path with the path defined inside the router.


// How Express combines paths
// SERVER.JS

// /api/auth

// AUTH.ROUTES.JS

// /signup

// Final endpoint
// POST

// /api/auth/signup


// SERVER.JS

// /api/products

// PRODUCT.ROUTES.JS

// /

// Final endpoint
// /api/products
app.use("/api/auth", authRoutes);// BASE PATH + ROUTE PATH = /api/auth/register, /api/auth/login, etc.
app.use("/api/products", productRoutes);



//Step 5: Create a root endpoint
// When someone visits:
// http://localhost:5000/
// The server responds with a JSON message confirming that the API is running.
// This is a simple health-check endpoint.
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Leather Jacket API running successfully"
  });
});

// Step 6: Define the port
// This means:
// - If the environment provides a PORT, use it.
// - Otherwise, use port 5000.
// A port is like a numbered communication endpoint through which your computer's network services receive connections.
const PORT = process.env.PORT || 5000;

// Initialize database before starting server
// Step 7: Start the server only after database initialization

// This is an excellent example of why we learned async/await earlier.
// Let's break down the logic:
// 1. startServer() is an asynchronous function.
// 2. await initializeDatabase() waits for the database initialization to finish.
// 3. If successful, app.listen() starts accepting incoming requests.
// 4. If initialization fails, the catch block handles the error.
// 5. process.exit(1) terminates the Node.js process with a failure status.


// Why initialize the database before starting the server?
// Imagine users start sending requests while your required database tables don't exist yet. Those requests could fail.
// Your approach ensures the database is initialized before the application begins listening for requests.
const startServer = async () => {
  try {
    await initializeDatabase();

    app.listen(PORT, () => {
      console.log(`🚀 Server is listening on http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error("❌ Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
