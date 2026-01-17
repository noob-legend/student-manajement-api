# 📚 REST API Siswa – Express & MongoDB

Project ini adalah **REST API sederhana** menggunakan **Node.js, Express, MongoDB, dan JWT Authentication**.  
Fitur utama meliputi **registrasi & login user**, serta **CRUD data siswa** yang dilindungi oleh **middleware autentikasi**.

---

## 🚀 Fitur Utama

- 🔐 Authentication (Register & Login)
- 🔑 JWT Authorization (Bearer Token)
- 👨‍🎓 CRUD Data Siswa
- 📄 Pagination (page & limit)
- 🛡️ Middleware Auth & Validasi
- 📦 MongoDB + Mongoose

---

## 🧱 Teknologi yang Digunakan

- Node.js
- Express.js
- MongoDB & Mongoose
- JSON Web Token (JWT)
- bcrypt
- dotenv

---

## 📁 Struktur Folder

project-root/
│
├── config/
│ └── ConnectDB.js
│
├── controller/
│ ├── authController.js
│ └── siswaController.js
│
├── middlewares/
│ ├── authMiddleware.js
│ └── validation.js
│
├── models/
│ ├── User.js
│ ├── Siswa.js
│ └── UserValidation.js
│
├── routers/
│ └── authRouter.js
│
├── services/
│ ├── authService.js
│ └── crudsiswa.js
│
├── .env
├── .gitignore
├── index.js
└── README.md

yaml
Salin kode

---

## ⚙️ Instalasi & Menjalankan Project

### 1️⃣ Clone Repository

```bash
git clone https://github.com/username/nama-project.git
cd nama-project
2️⃣ Install Dependency
bash
Salin kode
npm install
3️⃣ Konfigurasi Environment
Buat file .env

env
Salin kode
PORT=5000
MONGO_URI=mongodb://localhost:27017/db_siswa
JWT_SECRET=secretkeykamu
4️⃣ Jalankan Server
bash
Salin kode
npm run dev
atau

bash
Salin kode
npm start
🔐 Authentication
📌 Register
POST

bash
Salin kode
/api/daftar
Body:

json
Salin kode
{
  "nama": "User Test",
  "email": "user@test.com",
  "sandi": "password123"
}
📌 Login
POST

bash
Salin kode
/api/login
Response:

json
Salin kode
{
  "message": "berhasil login",
  "token": "JWT_TOKEN"
}
Gunakan token sebagai:

makefile
Salin kode
Authorization: Bearer JWT_TOKEN
👨‍🎓 API Siswa (Protected)
Semua endpoint di bawah wajib login

🔹 Tampilkan Semua Siswa (Pagination)
GET

bash
Salin kode
/api/siswa/tampilkan-semua?page=1&limit=20
🔹 Tambah Siswa
POST

bash
Salin kode
/api/siswa/daftar
Body:

json
Salin kode
{
  "nama": "Jajang Miharja",
  "kelas": "ipa",
  "umur": 16,
  "alamat": "jalan veteran"
}
🔹 Cari Siswa
GET

bash
Salin kode
/api/siswa/cari-siswa/:id
🔹 Update Siswa
PUT

bash
Salin kode
/api/siswa/perbarui-siswa/:id
🔹 Hapus Siswa
DELETE

bash
Salin kode
/api/siswa/hapus-siswa/:id
🛡️ Catatan Keamanan
Password di-hash menggunakan bcrypt

JWT digunakan untuk proteksi endpoint

Validasi request menggunakan middleware

📌 Catatan Pengembangan
Project ini cocok untuk:

Latihan backend

Belajar JWT Auth

Testing pagination & filtering

Dasar menuju REST API production

✨ Author
Noob Legend
Backend Developer (Learning Path)
```
