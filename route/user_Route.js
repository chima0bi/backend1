import express from "express";
import { createStudents, deleteUser, getAllStudents, getUserById, loginUser, updateUser } from "../controller/user-ctrller.js";

const router = express.Router();
router.post("/register", createStudents);
router.get('/', getAllStudents);
router.get("/login", loginUser);
router.get("/:id", getUserById);
router.put("/update/:id", updateUser);
router.delete("/delete/:id", deleteUser);

export default router; 