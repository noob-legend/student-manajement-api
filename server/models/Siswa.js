import mongoose from "mongoose";

const siswaSchema = new mongoose.Schema(
  {
    nama: {
      type: String,
      required: true,
      trim: true,
    },
    kelas: {
      type: String,
      required: true,
    },
    umur: {
      type: Number,
      required: true,
      min: 5,
    },
    alamat: {
      type: String,
    },
  },
  {
    timestamps: true,
    collection: "siswa",
  }
);

const siswaModel = mongoose.model("Siswa", siswaSchema);
export default siswaModel;
