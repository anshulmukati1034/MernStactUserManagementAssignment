import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";
import upload from "../middleware/upload.js";


import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  changePassword,
  getProfile,
  updateProfile,
} from "../controllers/userController.js";

const router = express.Router();

router.use(protect, isAdmin);

router.put("/change-password", changePassword);
router.get("/profile", protect, getProfile);
// router.put("/profile", protect, updateProfile);
router.put(
  "/profile",
  protect,
  upload.single("image"), 
  updateProfile
);

router.get("/", getUsers);
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);




export default router;