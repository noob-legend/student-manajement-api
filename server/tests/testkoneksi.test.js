import connectDB from "../config/ConnectDB";
import mongoose from "mongoose";

describe("testing koneksi", () => {
  beforeAll(async () => {
    await connectDB();
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  test("test koneksi", async () => {
    expect(mongoose.connection.readyState).toBe(1);
  });
});
