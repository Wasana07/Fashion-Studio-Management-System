// seedUsers.js
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import { User } from "./src/models/User.js"; // adjust path if needed

dotenv.config();

// Sample users
const users = [
  { name: "Alice", email: "alice@example.com", mobile: "1234567890", password: "1234" },
  { name: "Bob", email: "bob@example.com", mobile: "0987654321", password: "abcd" },
  { name: "Charlie", email: "charlie@example.com", mobile: "5555555555", password: "pass123" },
];

const seedUsers = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");

    // Clear existing users (optional)
    await User.deleteMany({});
    console.log("Existing users deleted");

    // Hash passwords and insert users
    const hashedUsers = await Promise.all(
      users.map(async (user) => {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        return { ...user, password: hashedPassword };
      })
    );

    await User.insertMany(hashedUsers);
    console.log("Sample users inserted successfully");

    // Close connection
    mongoose.connection.close();
  } catch (error) {
    console.error("Error seeding users:", error);
    process.exit(1);
  }
};

seedUsers();
