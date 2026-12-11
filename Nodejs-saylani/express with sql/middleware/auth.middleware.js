// 1. Authentication Middleware: Checks whether a user is authenticated before accessing protected routes.
// 2. Upload Middleware: Handles files uploaded by users.
// Let's understand them without overcomplicating things.

// 1. What is the primary responsibility of authentication middleware? Verify the user's JWT before allowing access
// 1. What is Middleware?
// Before understanding the code, understand this concept.
// Middleware is a function that executes between receiving an HTTP request and sending the response (or passing control to the next function).
// Imagine your website has a protected route where users can add products.
// Should everyone be allowed to add products?
// No. Only authenticated users should be allowed.
// So, before allowing the request to reach the product controller, we introduce middleware
// Note : The middleware acts like a security guard checking your identity before allowing you into a restricted area.


// Authentication Middleware
import jwt from "jsonwebtoken"; // Import JWT



// jwt.sign(...) -> Generate JWT
// Step 2: Understanding req, res and next
// export const authenticate = (req, res, next) => {

// - req: Incoming request.
// - res: Response sent to the client.
// - next: Function that passes control to the next middleware or route handler.
// This next() is extremely important.
// If authentication succeeds, your middleware calls next() so the next function can execute.
// If authentication fails, it sends an error response and does not call next().

export const authenticate = (req, res, next) => {
  //   const authorization = req.get("authorization");
  //   const match = authorization && authorization.match(/^Bearer\s+(\S+)$/i);
  // Step 3: Extracting the Authorization header
  // When your frontend sends a protected request, it should include an HTTP header like this: Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

  // What is happening?
  // - Authorization is the HTTP header name.
  // - Bearer identifies the authentication scheme.
  // - The remaining string is the JWT.
  // req.get("authorization") retrieves this header.
  const authorization = req.get("authorization");

  // Extracting the token
  // Let's understand it, Suppose: authorization = "Bearer abc123xyz";
  // authorization.split(" ") - Splits the string wherever a space occurs.
  // Result: ["Bearer", "abc123xyz"] Then  [1] access the second element so match = "abc123xyz";
  // What does && mean here?
  // It is the logical AND operator.
  // It prevents calling .split() if authorization is missing.
  // If the header is missing, match becomes undefined. => match = undefined
  const match = authorization && authorization.split(" ")[1];

  // Step 5: Check whether a token exists - If there is no token, return HTTP 401.The return stops execution immediately.
  if (!match) {
    return res.status(401).json({
      success: false,
      message: "Authentication token required"
    });
  }

  try {
    // Now, in middleware, we use: jwt.verify(...) That verifies whether the token is valid and correctly signed.
    // Remember the difference:
    // Function	Responsibility
    // jwt.sign()	Creates a signed token.
    // jwt.verify()	Verifies a token.
    // Step 6: Verify the JWT
    // Here is an important issue in your code
    // const user = jwt.verify(match[1], process.env.JWT_SECRET);
    // Bug in your current code
    // You already extracted the token using:
    // const match = authorization.split(" ")[1];
    // Therefore, match is already the token string.
    // You should write:
    // const user = jwt.verify(match, process.env.JWT_SECRET);
    // Why ?
    // Because match[1] accesses the second character of the token, not the token itself.
    // This would cause authentication to fail.

    // Let's understand what jwt.verify() does:
    // 1. Receives the token.
    // 2. Checks its signature using JWT_SECRET.
    // 3. Checks its expiration.
    // 4. Returns the decoded payload if valid.
    // 5. Throws an error if invalid or expired.
    const user = jwt.verify(match, process.env.JWT_SECRET);

    // Validate the decoded payload
    // This checks two things: First: typeof user === "string"
    // JWT verification can return a string or an object, depending on the token payload.
    // Your application expects an object.
    // Second: !user.id
    // Checks whether the user ID is missing or falsy.
    // If either condition is true, the token is rejected.
    if (typeof user === "string" || !user.id) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token"
      });
    }

    // Step 8: Attaching user information to req
    //This is one of the most important lines in your entire authentication system.
    // Why?
    // Because now the authenticated user's information is attached to the request object.
    // For example:
    // req.user = {
    //   id: 5,
    //   email: "ali@gmail.com"
    // };
    // Remember your Product Controller?user_id: req.user.id
    // Now you understand where req.user comes from!
    // The authentication middleware verifies the token and attaches the decoded user payload to req.user.
    // This allows your product controller to identify who is adding the product.
    req.user = user;


    // Step 9: Understanding next()
    // return next();
    // This passes control to the next function.

    // For example, your route might look like this:
    // router.post(
    //   "/products",
    //   authenticate,
    //   upload.array("images", 5),
    //   addProduct
    // );

    // Execution order:
    // 1. authenticate verifies the JWT.
    // 2. upload.array() processes uploaded images.
    // 3. addProduct executes the controller.
    // If authentication fails, the remaining functions are not executed.
    return next();

    // Step 10: Understanding catch()
    // If JWT verification fails, an error is thrown.
    // instanceof checks whether the error belongs to the specified error class.
    // jwt.JsonWebTokenError identifies JWT-related verification errors, including invalid signatures.
    // next(error) passes unexpected errors to Express's error-handling middleware.
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired authentication token"
      });
    }

    return next(error);
  }
};


// 3. A small improvement to your authentication middleware
// Your original code extracts the token using split(" ")[1], which doesn't properly validate the Bearer format.

// I recommend this corrected version:
// This version also checks that the header actually follows the Bearer token format.
// import jwt from "jsonwebtoken";

// export const authenticate = (req, res, next) => {
//   // Get the Authorization header
//   const authorization = req.get("authorization");

//   // Extract the token only if it follows Bearer format
//   const match = authorization &&
//     authorization.match(/^Bearer\s+(\S+)$/i);

//   // Reject missing or malformed tokens
//   if (!match) {
//     return res.status(401).json({
//       success: false,
//       message: "Authentication token required"
//     });
//   }

//   try {
//     // Verify the extracted JWT
//     const user = jwt.verify(
//       match[1],
//       process.env.JWT_SECRET
//     );

//     // Ensure the payload contains a valid user ID
//     if (typeof user === "string" || !user.id) {
//       return res.status(401).json({
//         success: false,
//         message: "Invalid authentication token"
//       });
//     }

//     // Attach authenticated user to request
//     req.user = user;

//     // Continue to the next middleware/controller
//     return next();

//   } catch (error) {
//     if (error instanceof jwt.JsonWebTokenError) {
//       return res.status(401).json({
//         success: false,
//         message: "Invalid or expired authentication token"
//       });
//     }

//     return next(error);
//   }
// };
