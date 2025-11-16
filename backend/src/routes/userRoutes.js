// userRoutes.js
import express from "express";
import {
  registerUser,
  loginUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

const router = express.Router();

// ===== Public routes =====
router.post("/register", registerUser);
router.post("/login", loginUser);

// ===== Admin or protected routes =====
router.get("/all-users", getAllUsers);
router.get("/user/:id", getUserById);
router.put("/update-user/:id", updateUser);
router.delete("/delete-user/:id", deleteUser);

export default router;
