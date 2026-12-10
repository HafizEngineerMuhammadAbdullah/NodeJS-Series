// Today's topic: Models in Node.js + PostgreSQL
// The most important thing I want you to understand is the difference between a Controller and a Model.

// Model
// Prepares and executes database queries


// You're importing the pool that we studied earlier.
// The pool manages database connections.
// Now this model can use the same pool to execute SQL queries
import pool from "../config/db.js";

// Function declaration
// - export: Makes the function available to other files.
// - createUser: Function name.
// - async: Allows asynchronous operations.
// - name, email, password: Parameters received from the controller
// INSERT INTO users (name, email, password)
// This tells PostgreSQL:
// "Insert a new record into the users table and populate these three columns."
// This is one of the most important concepts in PostgreSQL queries.
// VALUES ($1, $2, $3)
// These are called parameterized query placeholders.
// They represent values supplied separately through the JavaScript array.
// [name, email, password]
// RETURNING id, name, email
// This is very important.
// Normally, an INSERT query adds a record to the database.
// But sometimes we also want PostgreSQL to return the newly inserted record.
// That's what RETURNING does.
// For example, after inserting Ali, PostgreSQL can return: {
//   rows: [
//     {
//       id: 1,
//       name: "Ali",
//       email: "ali@gmail.com"
//     }
//   ]
// }
// Notice something?
// We didn't request the password in RETURNING.
// That's good because we don't need to send the password hash back to the controller.
// Why return pool.query()?
// return pool.query(...); - pool.query() executes the SQL query and returns a Promise containing the query result.
// Because the function is asynchronous, its caller can use await: const result = await createUser(...);


export const createUser = async (name, email, password) => {
  return pool.query(
    `INSERT INTO users (name, email, password)
     VALUES ($1, $2, $3)
     RETURNING id, name, email`,
    [name, email, password]
  );
};

// This function retrieves a user from the database using their email.
// SELECT * FROM users WHERE email = $1
// SQL	Meaning
// SELECT -> Retrieve data.
// *-> Retrieve all columns.
// FROM -> users	Retrieve from users table.
// WHERE -> Apply a condition.
// email = $1	-> Match the supplied email.
// Suppose the frontend sends: ali@gmail.com
// The model executes the equivalent of:
// SELECT * FROM users
// WHERE email = 'ali@gmail.com';
// But importantly, the actual query uses the safe parameterized form.
export const findUserByEmail = async (email) => {
  const result = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );


  // Now understand this line: return result.rows[0] - PostgreSQL query results have a rows array.
  // Imagine: result = {
  //   rows: [
  //     {
  //       id: 1,
  //       name: "Ali",
  //       email: "ali@gmail.com",
  //       password: "hashed_password"
  //     }
  //   ]
  // };

  // result.rows[0] returns the first matching user object.
  // If no user is found, result.rows is an empty array, so result.rows[0] becomes undefined.
  // This is why your controller checks: if (!user) {
  // Invalid email
  // }
  // Important security observation: Unlike createUser, this function retrieves the password hash too. That's necessary for bcrypt.compare() during login. Never send this complete object to the frontend.
  return result.rows[0];
};