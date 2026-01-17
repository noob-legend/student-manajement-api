import {
  buat,
  tampilkanSemua,
  hapus,
  cari,
  perbarui,
} from "../services/crudsiswa.js";

export const buatSiswa = async (req, res) => {
  const siswaBaru = await buat(req.body);
  res.status(201).json(siswaBaru);
};

export const tampilkanSemuaSiswa = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const dataSemua = await tampilkanSemua(page, limit);
  res.status(200).json(dataSemua);
};

export const hapusData = async (req, res) => {
  try {
    const { id } = req.params;
    const hasil = await hapus(id);
    res.status(200).json(hasil);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const cariSiswa = async (req, res) => {
  try {
    const { id } = req.params;
    const hasil = await cari(id);
    res.status(200).json(hasil);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const perbaruiSiswa = async (req, res) => {
  const { id } = req.params;
  const hasil = await perbarui(id, req.body);
  res.status(200).json(hasil);
};
