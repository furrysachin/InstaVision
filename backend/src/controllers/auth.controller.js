// 🧩 Required modules import kiye gaye
import bcrypt from "bcryptjs"; // Password ko hash aur compare karne ke liye
import userModel from "../models/user.model.js"; // User model import (ye abhi use nahi ho raha)
import { createUser ,findUser,findOneUser } from "../dao/user.dao.js"; // DB se user create/find karne ke functions
import jwt from "jsonwebtoken"; // JWT token generate karne ke liye
import config from "../config/config.js"; // Config file se secret key wagaira import

// =========================================
// 🔐 Register Controller - user ko register karta hai
// =========================================
export async function registerController(req, res) {
    // Request body se username, email, aur password nikala
    const { username, email, password } = req.body;

    // Check kiya ki koi user same username ya email ke saath already exist to nahi karta
    const isUserExist = await findOneUser({
        $or: [
            { username }, // agar username match karta ho
            { email }     // ya phir email match karta ho
        ]
    });

    // Agar user already exist karta hai to error response bhej do
    if (isUserExist) {
        return res.status(400).json({
            message: "User already exists"
        });
    }

    // Password ko hash (encrypt) kiya using bcrypt, 10 salt rounds ke saath
    const hashedPassword = await bcrypt.hash(password, 10);

    // Naya user database me create kiya with hashed password
    const user = await createUser({
        username,
        email,
        password: hashedPassword
    });

    // JWT token generate kiya user ki _id ke basis par
    const token = jwt.sign({ _id: user._id }, config.JWT_SECRET);

    // Token ko browser ke cookies me store kar diya
    res.cookie("token", token);

    // Success response bheja with user details (password ko exclude kiya gaya hai)
    return res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            bio: user.bio,       // optional field
            image: user.image    // optional field
        }
    });
}

// =========================================
// 🔑 Login Controller - user ko login karta hai
// =========================================
export async function loginController(req, res) {
    // Request body se email, password aur username nikala
    const { email, password, username } = req.body;

    // Database me user ko dhunda based on email ya username
    const user = await findOneUser({
        $or: [
            { email },    // email match kare
            { username }  // ya username match kare
        ]
    });

    // Agar user nahi mila to invalid credentials ka response do
    if (!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        });
    }

    // Compare kiya entered password ko aur saved hashed password ko
    const isPasswordValid = await bcrypt.compare(password, user.password);

    // Agar password match nahi karta to error response bhejo
    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        });
    }

    // Password sahi hai to JWT token generate karo
    const token = jwt.sign({ _id: user._id }, config.JWT_SECRET);

    // Token ko cookies me store karo for future authentication
    res.cookie("token", token);

    // Login successful response bhejo with user details
    return res.status(200).json({
        message: "User logged in successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            bio: user.bio,       // optional field
            image: user.image    // optional field
        }
    });
}
