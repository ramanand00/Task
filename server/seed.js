const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

const seedUser = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected for Seeding");

    // Check if user already exists
    const existingUser = await User.findOne({
      email: "admin@riseuptech.com",
    });

    if (existingUser) {
      console.log("User already exists");
      process.exit();
    }

    // Hash password
    const hashedPassword = await bcrypt.hash("admin123", 10);

    // Create user
    const user = await User.create({
      name: "Admin",
      email: "admin@riseuptech.com",
      password: hashedPassword,
    });

    console.log("User Created Successfully ✅");
    console.log("Email:", user.email);
    console.log("Password: admin123");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedUser();
