// auth.routes.js — Authentication routes
// What is the purpose?
// This file defines the URLs through which users can register and log in.


// - express.Router() creates a separate router to organize related routes.
// - router.post() defines an HTTP POST endpoint.
// - signup and login are controller functions that handle the actual logic.
// - export default router makes this router available to the main server file.

// ===================================
// Authentication endpoints
// POST
// /api/auth/signup

// Calls the signup controller to register a user.

// POST
// /api/auth/login

// Calls the login controller to authenticate a user.
// Notice something important: these routes don't contain the signup or login logic themselves. They simply direct requests to the appropriate controllers.
import express from "express";
import { signup, login } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

export default router;