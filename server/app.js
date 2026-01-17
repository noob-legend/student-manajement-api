import connectDB from "./config/ConnectDB.js";
import express from "express";
import env from "dotenv";
import router from "./routers/authRouter.js";

env.config();
const app = express();
const PORT = process.env.PORT || 5000;
connectDB();
app.use(express.json());

app.use("/api", router);

app.listen(PORT, () => {
  console.log("server is running on port ", PORT);
});
