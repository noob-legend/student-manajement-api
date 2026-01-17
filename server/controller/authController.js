import { registerUser, loginUser } from "../services/authService.js";

export const register = async (req, res) => {
  try {
    const hasil = await registerUser(req.body);
    res.status(201).json({ message: "pendaftaran berhasil", hasil });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, sandi } = req.body;
    const token = await loginUser(email, sandi);
    res.status(200).json({ message: "berhasil login", token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
