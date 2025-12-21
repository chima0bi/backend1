import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import userRoute from "./route/user_Route.js";
import product from "./route/product_Route.js";

const app = express();

const AllowedOrigins = ["http://localhost:5173", "http://localhost:5173"]; // restrict to my dev origin

//Middleware
app.use(express.json());

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true); //mobile apps, postman
      if (AllowedOrigins.includes(origin)) {
        return callback(null, true);
      } else {
        return callback(new Error("Not Allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// app.use((req, res, next) => {
//   console.log(`${req.method} ${req.url}`);
//   next();
// });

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
