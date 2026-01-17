import { register, login } from "../controller/authController.js";
import validasi from "../middlewares/validation.js";
import authUser from "../middlewares/authMiddleware.js";
import UserValidation from "../models/UserValidation.js";
import {
  buatSiswa,
  tampilkanSemuaSiswa,
  hapusData,
  perbaruiSiswa,
  cariSiswa,
} from "../controller/siswaController.js";
import express from "express";

const router = express.Router();

router.post("/daftar", validasi(UserValidation), register);
router.post("/login", login);

// siswa
router.get("/siswa/tampilkan-semua", authUser, tampilkanSemuaSiswa);
router.post("/siswa/daftar", authUser, buatSiswa);
router.delete("/siswa/hapus-siswa/:id", authUser, hapusData);
router.put("/siswa/perbarui-siswa/:id", authUser, perbaruiSiswa);
router.get("/siswa/cari-siswa/:id", authUser, cariSiswa);

export default router;
