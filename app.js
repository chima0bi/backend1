import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import userRoute from "./route/user_Route.js";

const app = express();
app.use(express.json());
dotenv.config();
app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
app.get("/", (req, res) => {
  res.send("welcome to Express Classwork?");
});

//Routes
app.use("/api/user", userRoute);

app.get('/', (req, res) => {
    res.send('API is running. Hello User');
});

mongoose
  .connect(
    "mongodb+srv://ozomameluchimaobi123_db_user:5pgCmnClXJVWE3pn@cluster0.z0hjexi.mongodb.net/?appName=Cluster0F"
  )
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch(() => {
    console.log("Error connecting to MongoDB:");
  });
