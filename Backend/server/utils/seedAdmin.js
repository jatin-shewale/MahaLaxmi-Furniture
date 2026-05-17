require("dotenv").config();
const connectDB = require("../config/db");
const User = require("../models/User");

const seedAdmin = async () => {
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD are required to seed an admin");
  }

  await connectDB();

  const existingAdmin = await User.findOne({ email: process.env.ADMIN_EMAIL.toLowerCase() });

  if (existingAdmin) {
    existingAdmin.name = existingAdmin.name || "Admin";
    existingAdmin.password = process.env.ADMIN_PASSWORD;
    existingAdmin.role = "admin";
    existingAdmin.isVerified = true;
    existingAdmin.otp = null;
    existingAdmin.otpExpiry = null;
    await existingAdmin.save();
    console.log("Admin account updated successfully");
    process.exit(0);
  }

  await User.create({
    name: "Admin",
    email: process.env.ADMIN_EMAIL.toLowerCase(),
    password: process.env.ADMIN_PASSWORD,
    role: "admin",
    isVerified: true,
  });

  console.log("Admin account created successfully");
  process.exit(0);
};

seedAdmin().catch((error) => {
  console.error("Failed to seed admin:", error.message);
  process.exit(1);
});
