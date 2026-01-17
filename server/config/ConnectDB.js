import mongoose from "mongoose";
import env from "dotenv";

env.config();
const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
};
export default connectDB;
