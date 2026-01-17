import siswa from "../models/Siswa.js";

//create
export const buat = async (data) => {
  const siswaBaru = await siswa.create(data);
  return siswaBaru;
};

//get all pagination
export const tampilkanSemua = async (page = 1, limit = 20) => {
  const skip = (page - 1) * limit;
  const semuaSiswa = await siswa.find({}).skip(skip).limit(limit);
  return semuaSiswa;
};

// read single
export const cari = async (id) => {
  const dapetSiswa = await siswa.findById(id);
  if (!dapetSiswa) {
    throw new Error("siswa tidak di temukan");
  }
  return dapetSiswa;
};

// update
export const perbarui = async (id, data) => {
  const perbaruiSiswa = await siswa.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  return perbaruiSiswa;
};

//delete
export const hapus = async (id) => {
  const deleted = await siswa.findByIdAndDelete(id);
  if (!deleted) {
    throw new Error("Data siswa tidak ditemukan");
  }
  return "data berhasil dihapus";
};
