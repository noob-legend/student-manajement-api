import jwt from "jsonwebtoken";
import env from "dotenv";
env.config();

let authUser = async (req, res, next) => {
  const token = req.header("Authorization")?.split(" ")[1];
  if (!token) {
    return res
      .status(400)
      .json({ message: "token tidak valid atau tidak di temukan" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(400).json({ message: "token tidak valid" });
  }
};
export default authUser;
