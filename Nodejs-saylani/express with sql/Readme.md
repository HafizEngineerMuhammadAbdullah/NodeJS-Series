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