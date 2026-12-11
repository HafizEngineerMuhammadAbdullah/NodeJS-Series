// product.routes.js — Product routes
// This is particularly important because it demonstrates how multiple middleware functions work together.

import express from "express";

// Here, we import three important things:
// - addProduct: controller responsible for inserting a product.
// - getProducts: controller responsible for retrieving products.
import {
  addProduct,
  getProducts
} from "../controllers/product.controller.js";


// - authenticate and upload: middleware that process requests before they reach the controller.
import { authenticate } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/upload.middleware.js";

const router = express.Router();

// JWT required for adding products
// Adding a product
// If authentication fails, Express sends the response immediately. The remaining middleware and controller do not execute.
router.post(
  "/",
  authenticate,
  upload.array("images", 5),
  addProduct
);

// One important connection to our previous lesson:
// req.user.id
// Your authenticate middleware attaches the verified JWT payload to req.user. That's how addProduct knows which user is adding the product.

// Public product listing
// Retrieving products
// This is a public route. Anyone can request the product list without providing a JWT.
// The complete endpoint is: GET /api/products
router.get("/", getProducts);

export default router;



// POST /api/products
// 1. authenticate

// Verifies the user's JWT token.

// 2. upload.array("images", 5)

// Multer processes uploaded images. Maximum 5 files.

// 3. addProduct

// Controller validates data and saves the product in PostgreSQL.