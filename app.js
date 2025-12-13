import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import userRoute from "./route/user_Route.js";
import product from "./route/product_Route.js";

const app = express();

//Middleware
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" })); // restrict to my dev origin
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

//Routes
app.use("/api/user", userRoute);
app.use("/api/product", product);
app.get("/", (req, res) => {
  res.send("welcome to Express Classwork?");
});

//start server
app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});

mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
    // process.exit(1);
  });

// Basic error handler (optional but helpful)
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ message: "Server error", error: err.message });
});
