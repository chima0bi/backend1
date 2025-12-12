import express from "express";
import {
  createStudents,
  deleteUser,
  getAllStudents,
  getUserById,
  loginUser,
  updateUser,
} from "../controller/user-ctrller.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

//Routes
router.post("/register", createStudents);
router.get("/getAllStudents", getAllStudents);
router.post("/login", loginUser);
router.get("/:id", getUserById);
router.put("/update/:id", updateUser);
router.delete("/delete/:id", deleteUser);

export default router;
