import User from "../models/User.js";
import bcrypt from "bcryptjs";

// GET ALL USERS
export const getUsers = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 10, 50);
    const search = req.query.search?.trim() || "";

    const skip = (page - 1) * limit;

    //ALWAYS FILTER role = user
    let query = {
      role: "user",
    };

    // SEARCH + ROLE FILTER COMBINED
    if (search) {
      query = {
        role: "user",
        $or: [
          { name: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
        ],
      };
    }

    const total = await User.countDocuments(query);

    const users = await User.find(query)
      .select("-password")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      data: users,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      msg: "Error fetching users",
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

    const user = await User.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });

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



export const changePassword = async (req, res) => {
  try {
    const userId = req.user.id; 
    const { oldPassword, newPassword } = req.body;

    // 1. Find user with password
    const user = await User.findById(userId).select("+password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 2. Check old password
    const isMatch = await bcrypt.compare(oldPassword, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Old password is incorrect" });
    }

    // 3. Hash new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // 4. Update password
    user.password = hashedPassword;
    await user.save();

    res.status(200).json({ message: "Password changed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// export const updateProfile = async (req, res) => {
//   try {
//     const userId = req.user.id;
//     const { name } = req.body;

//     const user = await User.findById(userId);

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     if (name) user.name = name;

//     await user.save();

//     const updatedUser = await User.findById(userId).select("-password");

//     res.status(200).json({
//       message: "Profile updated successfully",
//       user: updatedUser,
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    if (!user) return res.status(404).json({ message: "User not found" });

    if (req.body?.name) user.name = req.body.name;

    if (req.file) {
      // CloudinaryStorage dono mein se koi ek deta hai
      user.image = req.file.secure_url || req.file.path;
      console.log("Uploaded image URL:", user.image); // ← debug ke liye
    }

    await user.save();
    const updatedUser = await User.findById(userId).select("-password");

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: "User update failed",
      error: error.message,
    });
  }
};


export const toggleUserStatus = async (req, res) => {
  try {
    const { userId } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.status = user.status === 1 ? 0 : 1;
    await user.save();

    return res.status(200).json({
      success: true,
      message: `User ${user.status === 1 ? "Activated" : "Deactivated"}`,
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};