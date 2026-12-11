// import pg from "pg";
// import dotenv from "dotenv";

// dotenv.config();

// const { Pool } = pg;

// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
//   ssl: {
//     rejectUnauthorized: false
//   }
// });

// export default pool;



// database configuration file.
// What are we trying to achieve?
// We want our Node.js application to communicate with a PostgreSQL database.
// Your application needs a way to communicate with the database. That's exactly what this file establishes.
// Importing dependencies
import pg from "pg";// pg is a PostgreSQL client library for Nodejs that helps to communicate with PostgreSQL database.  
import dotenv from "dotenv";//dotenv is a library that loads environment variables from  a .env file into process.env.

// This line tells dotenv to read the .env file and load it's variables into process.env. 
dotenv.config();

// extract the Pool property from the pg object/library.
const { Pool } = pg;

// Connection Pooling
// A connection pool maintains a collection of reusable database connections.
const pool = new Pool({
  // It tells PostgreSQL where to connect and provides the necessary connection credentials.
  connectionString: process.env.DATABASE_URL,
  ssl: {//SSL enables encrypted communication between your application and the database.
    rejectUnauthorized: false // disables certificate verification
  }
});


// Connect and initialize database tables
// What is the purpose of this function?
// Its responsibility is to:
// 1. Connect to PostgreSQL.
// 2. Check whether the users table exists.
// 3. Create the users table if it doesn't exist.
// 4. Check whether the products table exists.
// 5. Create the products table if it doesn't exist.
// 6. Release the database connection.
// In simple words, it prepares your database before your application starts using these tables.
// This is a named export.
// Another file can import it like this: import pool, { initializeDatabase } from "./database.js";
export const initializeDatabase = async () => {
  // Getting a database connection
  // pool.connect() requests an available connection.
  // await waits until the connection is available.
  // client stores the acquired connection.
  const client = await pool.connect();

  //   await tells JavaScript to wait for the operation to finish before moving to the next statement inside the async function.
  // Important distinction:
  // - pool = Collection of reusable database connections.
  // - client = One individual connection acquired from that pool.



  //try contains the operations we want to execute.
  // If everything works, the program executes the statements inside try.
  // catch
  // If an error occurs inside try, JavaScript jumps to catch.
  // For example:
  // - Database permissions are insufficient.
  // - SQL syntax is incorrect.
  // - A referenced table doesn't exist.
  try {// JavaScript error handling
    // // Database operations
    console.log("\n=================================");
    console.log("   DATABASE INITIALIZATION");
    console.log("=================================\n");

    //PostgreSQL maintains system information about its database objects.
    // For example:
    // - Which tables exist?
    // - Which schemas contain those tables?
    // - What are their names?
    // Check and create USERS table
    // information_schema.tables provides information about tables in the database.
    // What is table_schema = 'public'?
    // A schema is a logical namespace that organizes database objects.
    // PostgreSQL commonly uses a schema named public by default.
    // What does SELECT EXISTS do?
    // It checks whether the specified query returns at least one record.
    // It returns a Boolean:
    // - true = Table exists.
    // - false = Table doesn't exist.
    const usersCheck = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'users'
      );
    `);

    //     Why?
    // Because client.query() returns a query result object.
    // Its rows property contains the returned records.
    // For example, conceptually:
    // {
    //   rows: [
    //     {
    //       exists: true
    //     }
    //   ]
    // }

    if (usersCheck.rows[0].exists) {
      console.log("✅ Users table already exists");
    } else {
      await client.query(`
        CREATE TABLE users (
          id SERIAL PRIMARY KEY,
          name VARCHAR(100) NOT NULL,
          email VARCHAR(150) UNIQUE NOT NULL,
          password TEXT NOT NULL,
          phone_no VARCHAR(20),
          address TEXT,
          role VARCHAR(50) DEFAULT 'user',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);

      console.log("✅ Users table created successfully");
    }

    // Check and create PRODUCTS table
    const productsCheck = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'products'
      );
    `);

    if (productsCheck.rows[0].exists) {
      console.log("✅ Products table already exists");
    } else {
      await client.query(`
        CREATE TABLE products (
          id SERIAL PRIMARY KEY,
          user_id INTEGER NOT NULL
            REFERENCES users(id) ON DELETE CASCADE,

          product_number VARCHAR(100) UNIQUE NOT NULL,
          name VARCHAR(200) NOT NULL,
          description TEXT,
          price DECIMAL(10,2) NOT NULL, -- This means a maximum of 10 digits in total, with 2 digits after the decimal point.

          material VARCHAR(100),
          leather_type VARCHAR(100),
          jacket_style VARCHAR(100),
          color VARCHAR(100),

          sizes TEXT[],-- This means an array of text values. For example: ['S', 'M', 'L', 'XL'] This is a PostgreSQL array data type.Instead of storing just one size, you can store multiple sizes:
          gender VARCHAR(50),

          image_url TEXT[],

          stock_quantity INTEGER DEFAULT 0, -- This means the default stock quantity is 0
         
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);

      console.log("✅ Products table created successfully");
    }

    console.log("\n=================================");
    console.log("   DATABASE READY");
    console.log("=================================\n");

  } catch (error) {
    console.error("❌ Database initialization failed:", error.message);
    throw error;//Re-throws the error so that the function's caller also knows initialization failed.

  } finally {//finally
    // This block executes whether the try succeeds or throws an error.
    client.release();//Releases the acquired connection back into the connection pool.
  }
};

export default pool;//This makes the database connection pool available to other files.
// import pool from "./database.js";
// Another file can now use the pool to execute database queries.
// So you are exporting two things:
// 1. pool — for database operations.
// 2. initializeDatabase — for preparing the database tables.

// Visualize the execution
// Acquire database connection
// pool.connect()
// try: Execute database operations
// Success
// Tables created or already exist
// Error
// catch handles the error
// finally: client.release()
// Return connection to pool

// One important detail: pool.connect() is currently before the try block. If acquiring the connection fails, the catch inside this function won't handle that failure. That's something we can improve later
