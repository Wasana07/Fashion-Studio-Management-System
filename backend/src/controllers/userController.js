// // userController.js
// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import { User } from "../models/User.js";

// // ===== Register a new user =====
// export const registerUser = async (req, res) => {
//   try {
//     const { name, email, mobile } = req.body;

//     if (!name || !email || !mobile) {
//       return res.status(400).json({ message: "Name, email, and mobile are required" });
//     }

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     const hashedPassword = await bcrypt.hash(mobile, 10);

//     const newUser = new User({
//       name,
//       email,
//       mobile,
//       password: hashedPassword
//     });

//     const user = await newUser.save();

//     const token = jwt.sign(
//       { _id: user._id, email: user.email },
//       process.env.JWTPRIVATEKEY,
//       { expiresIn: "7d" }
//     );

//     const userData = { _id: user._id, name: user.name, email: user.email, mobile: user.mobile };

//     res.status(201).json({
//       message: "User registered successfully",
//       token,
//       user: userData
//     });
//   } catch (err) {
//     console.error("Registration error:", err);
//     res.status(500).json({ message: "Error registering user", error: err.message });
//   }
// };

// // ===== Login =====
// export const loginUser = async (req, res) => {
//   try {
//     const { email, mobile } = req.body;

//     if (!email || !mobile) {
//       return res.status(400).json({ message: "Email and mobile are required" });
//     }

//     const user = await User.findOne({ email });
//     if (!user) return res.status(401).json({ message: "Invalid email or mobile" });

//     const validPassword = await bcrypt.compare(mobile, user.password);
//     if (!validPassword) return res.status(401).json({ message: "Invalid email or mobile" });

//     const token = jwt.sign(
//       { _id: user._id, email: user.email },
//       process.env.JWTPRIVATEKEY,
//       { expiresIn: "7d" }
//     );

//     const userData = { _id: user._id, name: user.name, email: user.email, mobile: user.mobile };

//     res.status(200).json({ message: "Login successful", token, user: userData });
//   } catch (err) {
//     console.error("Login error:", err);
//     res.status(500).json({ message: "Error logging in", error: err.message });
//   }
// };

// // ===== Get all users =====
// export const getAllUsers = async (req, res) => {
//   try {
//     const users = await User.find().select("name email mobile");
//     res.status(200).json(users);
//   } catch (err) {
//     console.error("Get all users error:", err);
//     res.status(500).json({ message: "Error fetching users", error: err.message });
//   }
// };

// // ===== Get user by ID =====
// // GET /api/users/:id
// export const getUserById = async (req, res) => {
//   try {
//     const userId = req.params.id;
//     const user = await User.findById(userId).select("name email phone address"); // only select these fields
//     if (!user) return res.status(404).json({ message: "User not found" });

//     res.status(200).json(user);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// // ===== Update user =====
// export const updateUser = async (req, res) => {
//   try {
//     const updates = Object.keys(req.body);
//     const allowedUpdates = ["name", "email", "mobile"];
//     const isValidOperation = updates.every((update) => allowedUpdates.includes(update));

//     if (!isValidOperation) return res.status(400).json({ message: "Invalid updates!" });

//     const user = await User.findById(req.params.id);
//     if (!user) return res.status(404).json({ message: "User not found" });

//     updates.forEach((update) => (user[update] = req.body[update]));
//     await user.save();

//     const userData = { _id: user._id, name: user.name, email: user.email, mobile: user.mobile };
//     res.status(200).json({ message: "User updated successfully", user: userData });
//   } catch (err) {
//     console.error("Update user error:", err);
//     res.status(500).json({ message: "Error updating user", error: err.message });
//   }
// };

// // ===== Delete user =====
// export const deleteUser = async (req, res) => {
//   try {
//     const user = await User.findByIdAndDelete(req.params.id);
//     if (!user) return res.status(404).json({ message: "User not found" });

//     res.status(200).json({ message: "User deleted successfully" });
//   } catch (err) {
//     console.error("Delete user error:", err);
//     res.status(500).json({ message: "Error deleting user", error: err.message });
//   }
// };
