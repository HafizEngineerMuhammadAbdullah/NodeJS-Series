4. Overall backend architecture
Now connect everything we've learned:
Frontend

Sends HTTP requests


Express server (server.js)

Receives requests and directs them to routes


Routes

Select the appropriate controller and middleware


Middleware (when required)

Authentication, image uploads, etc.


Controllers

Business logic and request/response handling


Models

Execute SQL queries


PostgreSQL Database

Stores users and products



JWT authentication flow
User logs in with email and password
           |
Server verifies credentials
           |
Server generates JWT token
           |
Client stores token and sends it with future requests
           |
Authentication middleware verifies token


Frontend
   |
User submits signup form
   |
Controller
   |
Validates input, hashes password, handles response
   |
Model
   |
Prepares and executes database queries
   |
Database configuration / Pool
   |
Provides PostgreSQL connection
   |
PostgreSQL Database
   |
Stores or retrieves records


4. How all four files communicate
This is the most important thing to understand from today's lesson.
User registration example :
Authentication Controller
   |
signup()
   |
User Model
   |
createUser(name, email, hashedPassword)
   |
Database Pool
   |
pool.query()
   |
PostgreSQL
   |
users table


Product creation example :
Product Controller
   |
addProduct()
   |
Product Model
   
createProduct({...})
   |
Database Pool
   |
pool.query()
   |
PostgreSQL
   |
products table

5. Your revision notes
Model Layer — Key Points
- Models contain database-related operations.
- pool.query() executes SQL queries.
- INSERT INTO inserts records.
- SELECT retrieves records.
- WHERE filters records.
- $1, $2... are parameterized query placeholders.
- Parameterized queries help prevent SQL injection.
- RETURNING returns inserted or modified records.
- result.rows contains returned records.
- result.rows[0] accesses the first record.
- ORDER BY sorts results.
- DESC means descending order.
- async/await handles asynchronous database operations.
- Object destructuring extracts properties from objects.

Correct!The pool provides database connections for executing SQL queries.
Correct!$2 corresponds to the second value in the JavaScript parameter array.
Correct!PostgreSQL returns the requested columns after insertion.
Correct!Accessing index zero of an empty array returns undefined.
Correct!DESC sorts timestamps from latest to earliest.
Correct!Object destructuring makes functions with many arguments easier to read and maintain.


Express middleware execution flow
Frontend Request
     |
User wants to add a product
      |
Authentication Middleware
     |
Is the JWT valid?
     |
Invalid token
     |
Return 401


Valid token
    |
Call next()

    |

Product Controller
     |
addProduct()


jwt.sign() (from the popular jsonwebtoken library in Node.js) creates and cryptographically signs a new JSON Web Token (JWT), returning it as a compact, URL-safe string formatted as header.payload.signature.

How it works (Syntax & Arguments)

jwt.sign() takes up to four arguments:
javascript
jwt.sign(payload, secretOrPrivateKey, [options, callback])
Use code with caution.

Parameter	Type	Description
payload	Object, Buffer, or String	The data (claims) you want to embed inside the token (e.g., { userId: 123, role: 'admin' }). Note: expiresIn and other standard claims only work if payload is a plain object literal.
secretOrPrivateKey	String, Buffer, or KeyObject	The secret key used for HMAC algorithms (like default HS256) or the private key used for RSA/ECDSA algorithms (like RS256).
options (optional)	Object	Configuration settings such as expiration time, algorithm, issuer, or audience.
callback (optional)	Function	If provided ((err, token) => {}), jwt.sign() runs asynchronously. If omitted, it runs synchronously and returns the token directly.


Common options you will use

• expiresIn: Sets when the token expires (exp claim). Accepts seconds as a number (3600) or human-readable strings ("1h", "7d", "30m").
• algorithm: Specifies the signing algorithm (defaults to "HS256"). Other common options include "HS512" or "RS256".
• issuer (iss): Identifies who created and signed the token (e.g., "my-auth-service").
• audience (aud): Identifies the intended recipients of the token (e.g., "https://example.com").
• subject (sub): Identifies the subject of the token (usually the user's unique ID).
• noTimestamp: Boolean (true/false). By default, jwt.sign() automatically adds an iat (Issued At) timestamp to the payload; setting this to true disables it.

What it returns

1. Synchronous mode (no callback): Returns the generated JWT string directly (e.g., "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEyMywiaWF0IjoxNzMz..."").
2. Asynchronous mode (with callback): Returns undefined and passes (err, token) into your callback function once signing completes.

Code Examples


Synchronous (Most common)

javascript
const jwt = require('jsonwebtoken');

const token = jwt.sign(
  { userId: 'u_987', email: 'dev@example.com' }, // Payload
  process.env.JWT_SECRET,                       // Secret key
  { expiresIn: '2h' }                           // Options
);

console.log(token); // "eyJhbGciOi..."
Use code with caution.

Asynchronous (Non-blocking for heavy RSA keys)

javascript
jwt.sign({ userId: 'u_987' }, privateKey, { algorithm: 'RS256' }, (err, token) => {
  if (err) return console.error(err);
  console.log(token);
});
Use code with caution.

Key Security & Practical Caveats

• Signing is NOT encryption: jwt.sign() only Base64URL-encodes the header and payload—anyone with the token can decode and read the payload. Never put passwords, API keys, or sensitive personal data inside the payload.
• Tamper-proof: The signature guarantees integrity. If someone alters even a single character in the payload, verification (jwt.verify()) will fail.
• Keep secrets out of code: Always load your secretOrPrivateKey from environment variables (process.env.JWT_SECRET), never hardcode it.
Would you like to see:
How to verify and decode this token on protected routes using jwt.verify()How to implement access and refresh tokens together in an Express login flowHow to convert the callback version into a Promise / async-await helper


5. Key points to remember
Middleware Revision Notes
Authentication
- Middleware executes between request and response.
- req = Incoming request.
- res = Outgoing response.
- next() = Pass control to the next function.
- req.get("authorization") = Reads authorization header.
- Bearer = Authentication scheme.
- jwt.sign() = Creates token.
- jwt.verify() = Verifies token.
- req.user = Stores authenticated user information.
- next(error) = Passes an error to Express error handling.

Multer
- Multer handles multipart/form-data.
- dest specifies the upload directory.
- req.files contains uploaded file information when using .array().
- upload.array("images", 5) accepts up to five files under the images field.
- Multer processes files before the controller executes.

In an Express backend, CORS (Cross-Origin Resource Sharing) is a security mechanism—usually implemented via the official cors middleware package—that adds specific HTTP headers to your server's responses to tell web browsers which external frontend origins are allowed to read data from your API. [1] (https://expressjs.com/en/resources/middleware/cors/), [2] (https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)

Why it is needed

• Browser Same-Origin Policy. By default, web browsers block frontend JavaScript from making API requests to a different origin (a combination of protocol, domain, and port). [1] (https://medium.com/@mdburkee/understanding-cors-in-full-stack-development-be39e742d948), [2] (https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
• Local development mismatches. Even if both apps run on your machine, a frontend at http://localhost:5173 calling an Express API at http://localhost:5000 counts as a cross-origin request because the ports differ. [1] (https://www.youtube.com/watch?v=fMwo0LBIlhY&t=53)
• Browser-only enforcement. Tools like Postman, cURL, or other backend servers ignore CORS completely. Your Express server still processes incoming requests unless you explicitly reject them, but the browser blocks the frontend from seeing the response if the proper headers are missing. [1] (https://expressjs.com/en/resources/middleware/cors/), [2] (https://www.youtube.com/watch?v=4KHiSt0oLJ0&t=32), [3] (https://www.youtube.com/shorts/qRp4AepVjl4)

How to use it in Express

1. Install the package. Run npm install cors in your backend project.
2. Enable it globally or selectively. Import and register it in your Express app before defining your routes: [1] (https://dev.to/husnain/what-are-cors-and-how-to-configure-it-in-node-4c3n), [2] (https://www.youtube.com/watch?v=fMwo0LBIlhY&t=53)
javascript
const express = require('express');
const cors = require('cors');
const app = express();

// Option 1: Allow requests from ANY origin (good for quick testing/public APIs)
app.use(cors());

// Option 2: Restrict to a specific frontend origin (recommended for production)
app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true // Required if sending cookies or Authorization headers
}));

app.get('/api/data', (req, res) => {
  res.json({ message: 'Success!' });
});
Use code with caution.

Key CORS headers configured by Express

• Access-Control-Allow-Origin. Specifies which domain(s) can access the resource (e.g., http://localhost:5173 or * for all). [1] (https://expressjs.com/en/resources/middleware/cors/), [2] (https://dev.to/husnain/what-are-cors-and-how-to-configure-it-in-node-4c3n), [3] (https://www.youtube.com/watch?v=4KHiSt0oLJ0&t=32)
• Access-Control-Allow-Methods. Lists allowed HTTP methods (GET, POST, PUT, DELETE, etc.). [1] (https://docs.nestjs.com/security/cors), [2] (https://expressjs.com/en/resources/middleware/cors/)
• Access-Control-Allow-Credentials. Allows the browser to include cookies or auth headers with cross-origin requests (cannot be used alongside a wildcard * origin). [1] (https://konghq.com/blog/learning-center/what-is-cors-cross-origin-resource-sharing), [2] (https://expressjs.com/en/resources/middleware/cors/)
Are you currently troubleshooting a specific CORS error, or do you need help configuring CORS for cookies/authentication or multiple frontend domains? Let me know your setup and I can give you the exact Express configuration.



Read 
Completed with input: {
  "path": "C:\\Users\\A1\\Desktop\\Web Development and Designing\\NodeJS\\Nodejs-saylani\\express with sql\\controllers\\product.controller.js"
}

Search for `upload|multer|productImage|image|file`

Find files matching `**/*`

Read 
Completed with input: {
  "path": "C:\\Users\\A1\\Desktop\\Web Development and Designing\\NodeJS\\Nodejs-saylani\\express with sql\\routes\\product.routes.js"
}

Read 
Completed with input: {
  "path": "C:\\Users\\A1\\Desktop\\Web Development and Designing\\NodeJS\\Nodejs-saylani\\express with sql\\middleware\\upload.middleware.js"
}

Read 
Completed with input: {
  "path": "C:\\Users\\A1\\Desktop\\Web Development and Designing\\NodeJS\\Nodejs-saylani\\express with sql\\server.js"
}

Use **`images`**, not `file`. Your route is configured to accept files under the field name `images` (up to 5 files) in `product.routes.js`.

In Postman:

1. Set the request to **POST** `http://localhost:5000/api/products`.
2. Under **Body → form-data**, add a row with key **`images`**. Change its type from **Text** to **File**, then choose your image. For multiple images, add more rows using the same key.
3. Add the required text fields: `product_number`, `name`, and `price`. Include a valid Bearer token under **Authorization**.
4. If you send `sizes`, enter a JSON array, for example `["S","M","L"]`.
5. Let Postman set the multipart `Content-Type` header automatically; don’t set it manually.

Using the key `file` won’t match the route’s `upload.array("images", 5)` configuration. If you still get a 400, check the response message: the controller also returns 400 when required product fields are missing, no image file was received, or `sizes` isn’t valid JSON. The accepted upload key and image-required check are shown in `product.controller.js`.