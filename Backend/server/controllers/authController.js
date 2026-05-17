const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const generateOtp = require("../utils/generateOtp");
const generateToken = require("../utils/generateToken");
const sendEmail = require("../utils/sendEmail");
const emailSubjects = require("../utils/emailSubjects");
const {
  loginAlertTemplate,
  otpEmailTemplate,
} = require("../templates/authTemplates");

const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone, address } = req.body;

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    throw new ApiError(409, "User with this email already exists");
  }

  const otp = generateOtp();
  const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password,
    phone,
    address,
    otp,
    otpExpiry,
  });

  await sendEmail(
    user.email,
    emailSubjects.OTP,
    otpEmailTemplate({ name: user.name, otp })
  );

  res.status(201).json({
    success: true,
    message: "Registration successful. Please verify the OTP sent to your email.",
    data: {
      userId: user._id,
      email: user.email,
      isVerified: user.isVerified,
    },
  });
});

const verifyOtp = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  if (!user.otp || user.otp !== otp) {
    throw new ApiError(400, "Invalid OTP");
  }

  if (!user.otpExpiry || user.otpExpiry.getTime() < Date.now()) {
    throw new ApiError(400, "OTP has expired");
  }

  user.isVerified = true;
  user.otp = null;
  user.otpExpiry = null;
  await user.save();

  const token = generateToken(user._id, user.role);

  res.json({
    success: true,
    message: "OTP verified successfully",
    data: {
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        role: user.role,
        isVerified: user.isVerified,
      },
    },
  });
});

const resendOtp = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  if (user.isVerified) {
    throw new ApiError(400, "User is already verified");
  }

  const otp = generateOtp();
  user.otp = otp;
  user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
  await user.save();

  await sendEmail(
    user.email,
    emailSubjects.OTP,
    otpEmailTemplate({ name: user.name, otp })
  );

  res.json({
    success: true,
    message: "A new OTP has been sent to your email",
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() });

  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, "Invalid email or password");
  }

  if (!user.isVerified) {
    throw new ApiError(403, "Please verify your account before logging in");
  }

  const token = generateToken(user._id, user.role);

  await sendEmail(
    user.email,
    emailSubjects.LOGIN_ALERT,
    loginAlertTemplate({
      name: user.name,
      email: user.email,
      loginTime: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    })
  );

  res.json({
    success: true,
    message: "Login successful",
    data: {
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        role: user.role,
        isVerified: user.isVerified,
      },
    },
  });
});

const getProfile = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: req.user,
  });
});

module.exports = {
  getProfile,
  login,
  register,
  resendOtp,
  verifyOtp,
};
