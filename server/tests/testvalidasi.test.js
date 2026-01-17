import joi from "joi";
import userValidation from "../models/UserValidation.js";

describe("test validasi", () => {
  test("nyoba validasi", () => {
    let hasil = "berhasil";
    const user = {
      nama: "noob legend",
      email: "nooblegend@gmail.com",
      sandi: "Nooblegend1$",
    };
    const { error } = userValidation.validate(user);

    if (error) {
      hasil = "gagal";
      console.log(error);
    }
    expect(hasil).toBe("berhasil");
  });
});
