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