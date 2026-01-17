import jwt from "jsonwebtoken";
import UserModel from "../models/User.js";
import bcrypt from "bcrypt";
import env from "dotenv";
env.config();

export const registerUser = async (UserData) => {
  const exitingUser = await UserModel.findOne({ email: UserData.email });

  if (exitingUser) {
    throw new Error("email sudah dipakai");
  }

  const hashingPassword = await bcrypt.hash(UserData.sandi, 10);

  const user = await UserModel.create({ ...UserData, sandi: hashingPassword });
  return user;
};

export const loginUser = async (email, sandi) => {
  const user = await UserModel.findOne({ email });

  if (!user) {
    throw new Error("email atau sandi tidak ditemukan");
  }

  const passowordMatch = await bcrypt.compare(sandi, user.sandi);
  if (!passowordMatch) {
    throw new Error("sandi salah");
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
  return token;
};
