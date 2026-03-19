import User from "../models/User.js";
import bcrypt from "bcryptjs";

// GET ALL USERS
export const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      msg: "Failed to fetch users",
      error: err.message,
    });
  }
};

// CREATE USER
export const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // 🔥 Validation
    if (!name || !email || !password || !role) {
      return res.status(400).json({
        success: false,
        msg: "All fields are required",
      });
    }

    // 🔥 Check existing email
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        msg: "Email already exists",
      });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hash,
      role,
    });

    res.status(201).json({
      success: true,
      msg: "User created successfully",
      data: user,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      msg: "User creation failed",
      error: err.message,
    });
  }
};

// UPDATE USER
export const updateUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    let data = { name, email, role };

    // Optional password update
    if (password) {
      data.password = await bcrypt.hash(password, 10);
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        msg: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      msg: "User updated successfully",
      data: user,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      msg: "User update failed",
      error: err.message,
    });
  }
};

// DELETE USER
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        msg: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      msg: "User deleted successfully",
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      msg: "User deletion failed",
      error: err.message,
    });
  }
};