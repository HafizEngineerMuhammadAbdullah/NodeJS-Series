// Multer Middleware — File Uploads


// What is Multer?
// Multer is a Node.js middleware used to handle multipart/form-data.

// Why do we need it?

// Imagine your frontend has a product form containing:
// - Product name
// - Price
// - Description
// - Multiple jacket images
// Normal JSON requests can carry text and structured data, but they cannot directly carry uploaded files as file objects.

// For that, the frontend commonly sends multipart/form-data.

// Multer processes that incoming request and makes the uploaded files available to your controller

import multer from "multer";


// Understanding dest : This tells Multer where to store uploaded files.
// For example:
// backend/
//   uploads/
//     image-12345.jpg
//     image-67890.jpg

// Multer generates filenames for the stored files.
// Your previous controller uses: req.files
// Where does that come from? Exactly! Multer.
const imageUrls = req.files.map(file =>
  `${req.protocol}://${req.get("host")}/uploads/${file.filename}`
);


// For example: const imageUrls = req.files.map(file =>
// `${req.protocol}://${req.get("host")}/uploads/${file.filename}`
// );
// Multer supplies the file information, and your controller uses it to generate URLs.
// One important distinction: Your Multer configuration only exports the middleware. The actual upload processing occurs when you attach it to a route, such as upload.array("images", 5).
// Also, multer({ dest: "uploads/" }) uses disk storage with generated filenames. You should add file-size limits, file-type validation, and appropriate storage protections before production.
export const upload = multer({
  dest: "uploads/"
});

// How image uploading works
// Frontend

// Product form + jacket images


// Multer Middleware

// Processes uploaded files


// uploads/ folder

// Stores uploaded image files


// Product Controller

// Reads req.files and generates image UR