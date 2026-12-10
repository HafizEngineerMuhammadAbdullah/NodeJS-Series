// Product Model —
import pool from "../config/db.js";//Exactly the same concept: import the database pool.


// Now: createProduct({
//   user_id,
//   product_number,
//   name,
//   // ...
// })
// This is called object destructuring in function parameters.
// The controller sends one object containing multiple properties.

// For example:
// createProduct({
//   user_id: 1,
//   product_number: "JKT-001",
//   name: "Black Leather Jacket",
//   price: 150,
//   color: "Black"
// });

// JavaScript extracts the object's properties into individual variables.
// This is especially useful when a function needs many arguments.

// INSERT INTO products (
//   user_id,
//   product_number,
//   name,
//   description,
//   price,
//   material,
//   leather_type,
//   jacket_style,
//   color,
//   sizes,
//   gender,
//   image_url,
//   stock_quantity
// )
// This tells PostgreSQL which columns will receive values.
// Next: VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) - There are 13 placeholders because we're inserting 13 values.

// Let's connect them:
// Placeholder	JavaScript value
// $1	user_id
// $2	product_number
// $3	name
// $4	description
// $5	price
// $6	material
// $7	leather_type
// $8	jacket_style
// $9	color
// $10	sizes
// $11	gender
// $12	image_url
// $13	stock_quantity
// The order matters!
// The first placeholder corresponds to the first value in the JavaScript array, the second to the second, and so on.
// If you accidentally change the order, you may insert incorrect values into your columns or get a database error.
// RETURNING * -> The * means return all columns of the inserted product record.

// For example, PostgreSQL returns:
// - Product ID
// - User ID
// - Product name
// - Price
// - Sizes
// - Image URLs
// - Stock quantity
// - Created timestamp
// - Updated timestamp
// This allows your controller to send the newly created product back to the frontend.

export const createProduct = async ({
  user_id,
  product_number,
  name,
  description,
  price,
  material,
  leather_type,
  jacket_style,
  color,
  sizes,
  gender,
  image_url,
  stock_quantity
}) => {
  return pool.query(
    `INSERT INTO products (
       user_id,
       product_number,
       name,
       description,
       price,
       material,
       leather_type,
       jacket_style,
       color,
       sizes,
       gender,
       image_url,
       stock_quantity
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
     RETURNING *`,
    [
      user_id,
      product_number,
      name,
      description,
      price,
      material,
      leather_type,
      jacket_style,
      color,
      sizes,
      gender,
      image_url,
      stock_quantity
    ]
  );
};

// This function retrieves all products.
// Let's break down the SQL:
// - SELECT * = Retrieve all columns.
// - FROM products = Retrieve records from the products table.
// - ORDER BY created_at = Sort according to creation time.
// - DESC = Descending order.

// What does DESC mean here?
// The newest products appear first, assuming their timestamps reflect when they were created.
// Keyword	Meaning
// ASC	Ascending: oldest first
// DESC	Descending: newest first
export const getAllProducts = async () => {
  return pool.query("SELECT * FROM products ORDER BY created_at DESC");
};