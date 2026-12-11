// Controller file - Handle User Authentication (Signup & Login) - Handle Incoming HTTP Requests.
// Authentication Controller — Signup & Login
// Purpose: Register new users and allow existing users to log in securely.
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// bcryptjs: Hashes passwords and compares passwords during login.
// jsonwebtoken: Creates JWT authentication tokens.
// createUser: Inserts a new user into PostgreSQL.
// findUserByEmail: Searches for a user using their email.
// Important: Controllers handle the application logic, while models handle database operations.
import {
  createUser,
  findUserByEmail
} from "../models/user.model.js";


// This function generates a JWT (JSON Web Token).
// Argument	Purpose
// { id, email }	User information stored in the token payload.
// JWT_SECRET	Secret key used to sign the token.
// expiresIn	Token expiration duration.
// || "1d" means if JWT_EXPIRES_IN is not defined, the token expires after one day.

// What is JWT?
// Imagine a user successfully logs in. Instead of asking for their email and password on every request, your server gives them a signed token.
// Remember: JWT is signed, not encrypted by default. Never put passwords or sensitive information in its payload.


// jwt.sign() (from the popular jsonwebtoken library in Node.js) creates and cryptographically signs a new JSON Web Token (JWT), returning it as a compact, URL-safe string formatted as header.payload.signature.

// How it works (Syntax & Arguments)

// jwt.sign() takes up to four arguments:
// javascript
// jwt.sign(payload, secretOrPrivateKey, [options, callback])
// Use code with caution.

// Parameter	Type	Description
// payload	Object, Buffer, or String	The data (claims) you want to embed inside the token (e.g., { userId: 123, role: 'admin' }). Note: expiresIn and other standard claims only work if payload is a plain object literal.
// secretOrPrivateKey	String, Buffer, or KeyObject	The secret key used for HMAC algorithms (like default HS256) or the private key used for RSA/ECDSA algorithms (like RS256).
// options (optional)	Object	Configuration settings such as expiration time, algorithm, issuer, or audience.
// callback (optional)	Function	If provided ((err, token) => {}), jwt.sign() runs asynchronously. If omitted, it runs synchronously and returns the token directly.


// Common options you will use

// • expiresIn: Sets when the token expires (exp claim). Accepts seconds as a number (3600) or human-readable strings ("1h", "7d", "30m").
// • algorithm: Specifies the signing algorithm (defaults to "HS256"). Other common options include "HS512" or "RS256".
// • issuer (iss): Identifies who created and signed the token (e.g., "my-auth-service").
// • audience (aud): Identifies the intended recipients of the token (e.g., "https://example.com").
// • subject (sub): Identifies the subject of the token (usually the user's unique ID).
// • noTimestamp: Boolean (true/false). By default, jwt.sign() automatically adds an iat (Issued At) timestamp to the payload; setting this to true disables it.

// What it returns

// 1. Synchronous mode (no callback): Returns the generated JWT string directly (e.g., "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEyMywiaWF0IjoxNzMz..."").
// 2. Asynchronous mode (with callback): Returns undefined and passes (err, token) into your callback function once signing completes.

// Code Examples


// Synchronous (Most common)

// javascript
// const jwt = require('jsonwebtoken');

// const token = jwt.sign(
//   { userId: 'u_987', email: 'dev@example.com' }, // Payload
//   process.env.JWT_SECRET,                       // Secret key
//   { expiresIn: '2h' }                           // Options
// );

// console.log(token); // "eyJhbGciOi..."
// Use code with caution.

// Asynchronous (Non-blocking for heavy RSA keys)

// javascript
// jwt.sign({ userId: 'u_987' }, privateKey, { algorithm: 'RS256' }, (err, token) => {
//   if (err) return console.error(err);
//   console.log(token);
// });
// Use code with caution.

// Key Security & Practical Caveats

// • Signing is NOT encryption: jwt.sign() only Base64URL-encodes the header and payload—anyone with the token can decode and read the payload. Never put passwords, API keys, or sensitive personal data inside the payload.
// • Tamper-proof: The signature guarantees integrity. If someone alters even a single character in the payload, verification (jwt.verify()) will fail.
// • Keep secrets out of code: Always load your secretOrPrivateKey from environment variables (process.env.JWT_SECRET), never hardcode it.
// Would you like to see:
// How to verify and decode this token on protected routes using jwt.verify()How to implement access and refresh tokens together in an Express login flowHow to convert the callback version into a Promise / async-await helper


// Remember your previous controller:
// jwt.sign(
//   {
//     id: user.id,
//     email: user.email
//   },
//   process.env.JWT_SECRET
// );

// Now jwt.verify() retrieves that payload.

// For example:
// {
//   id: 5,
//   email: "ali@gmail.com",
//   iat: 1790000000,
//   exp: 1790086400
// }
// iat represents when the token was issued, and exp represents its expiration time.

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id,  // Payload
      email: user.email
    },
    process.env.JWT_SECRET, // Secret key
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "1d"   // Options
    }
  );
};

// generates  "eyJhbGciOi..."

// FOR SIGNUP
// This is an Express controller function.
// Two important parameters:
// - req = Request received from the client.
// - res = Response sent back to the client.
export const signup = async (req, res) => {
  try {
    // Extract user information - req.body contains data sent by the frontend.
    // {
    // "name": "Ali",
    // "email": "ali@gmail.com",
    // "password": "mypassword123"
    // } Destructuring extracts these three values.
    const { name, email, password } = req.body;


    // Validate required fields
    // If any required field is missing, the server returns HTTP 400 (Bad Request).
    // return stops the remaining signup function from executing.
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    // Rejects passwords shorter than eight characters.
    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters"
      });
    }
    // Check whether the email already exists - The model searches PostgreSQL for an existing user with that email.
    const existingUser = await findUserByEmail(email);
    // HTTP 409 means Conflict.
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered"
      });
    }
    // Hash the password
    // Instead of storing that original password, bcrypt produces a password hash.
    // 12 represents the bcrypt cost factor (salt rounds).
    // The higher the cost, the more computationally expensive the hashing operation
    const hashedPassword = await bcrypt.hash(password, 12);
    // Create the user
    // Calls the model function to insert the user into PostgreSQL.
    const result = await createUser(
      name,
      email,
      hashedPassword
    );

    // PostgreSQL returns the inserted record, and rows[0] accesses its first row.
    const user = result.rows[0];
    // Generate JWT (Creates an authentication token for the newly registered user)
    const token = generateToken(user);

    // Send response
    // HTTP 201 means Created.
    // The frontend receives the success message, token, and user information.
    res.status(201).json({
      success: true,
      message: "Registration successful",
      token,
      user
    });


  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Signup failed"
    });
  }
};

// FOR LOGIN
// Login follows a similar process, but instead of creating a new user, it verifies an existing user.
export const login = async (req, res) => {
  try {
    // Extract credentials
    const { email, password } = req.body;

    // Validate inputs
    // If either is missing, return HTTP 400.
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required"
      });
    }

    // Find the user
    const user = await findUserByEmail(email);

    // If no user exists, return HTTP 401 (Unauthorized)
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Compare passwords
    // Why?
    // Because we never need to decrypt the stored password. Bcrypt compares the entered password against the stored hash.
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Generate token(If the password is correct, generate a JWT.)
    const token = generateToken(user);

    // Return response
    // Notice that the login response deliberately excludes user.password.
    // That's good security practice.
    res.json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Login failed"
    });
  }
};


// You generate a JWT during both signup and login because each flow creates a separate authenticated session or request chain, and the client needs a token right away to access protected routes without re-entering credentials.

// Why it happens in both places

// • After signup: Once the server saves the new user, issuing a JWT lets the user enter the app immediately instead of forcing them to go back to the login screen and type their password a second time.
// • After login: When a returning user signs in and passes credential checks, the server issues a fresh JWT for that new login session.
// • Stateless requests: Because HTTP doesn't remember previous requests on its own, the client attaches the JWT to later requests so the server knows who is calling.

// When you might skip one

// • Email/account verification required: If a new user isn't allowed into protected features until they verify their email or get approved, you can hold off on issuing a JWT at signup and only issue it at login (or once verified).
// • Shared helper function: You usually don't write duplicate token logic—both /signup and /login simply call the same generateToken(user) helper once the user record is saved or verified.
// Are you building this in a specific framework or language (like Node/Express, Django, or Spring), or deciding whether to require email verification before issuing a token?



// {
//     "name" : "Dr Muhammad Abdullah",
//     "email" : "abdullahkhan@gmail.com",
//     "password" : "abdul123"
// }


// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NSwiZW1haWwiOiJhYmR1bGxhaGtoYW5AZ21haWwuY29tIiwiaWF0IjoxNzk3MDQxODcxLCJleHAiOjE3OTcxMjgyNzF9.5wbpDyCq6rqts316safNnwsQmIN3e7Qx3Tr44sPYJhg