import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/user-model.js";

// ADIM 2: Kayıt (POST /auth/register)
export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        error: { message: "Ad, e-posta ve parola zorunludur." },
      });
    }

    if (String(password).length < 6) {
      return res.status(400).json({
        error: { message: "Parola en az 6 karakter olmalıdır." },
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        error: { message: "Bu e-posta adresi zaten kayıtlı." },
      });
    }

    const passwordHash = await bcrypt.hash(String(password), 10);

    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      passwordHash,
    });

    return res.status(201).json(user);
  } catch (err) {
    next(err);
  }
};

// ADIM 3: Giriş (POST /auth/login)
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: { message: "E-posta ve parola zorunludur." },
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(401).json({
        error: { message: "Geçersiz e-posta veya parola." },
      });
    }

    const isMatch = await bcrypt.compare(String(password), user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({
        error: { message: "Geçersiz e-posta veya parola." },
      });
    }

    const token = jwt.sign(
      { sub: user._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );

    return res.status(200).json({ token, user });
  } catch (err) {
    next(err);
  }
};

// ADIM 5: Ben kimim? (GET /auth/me)
export const me = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(401).json({
        error: { message: "Kullanıcı bulunamadı." },
      });
    }
    return res.status(200).json(user);
  } catch (err) {
    next(err);
  }
};