import bcrypt from "bcrypt";
import { mahaSantri } from "../database/data.js";

const saltRounds = 10;

export const respond = (app) => {
  // GET - untuk menampilkan data semua santrinya
  app.get("/mahasantri", (req, res) => {
    try {
      res.status(200).json({
        status: true,
        message: "berhasil ngambil data nih boss!",
        data: mahaSantri,
      });
    } catch (error) {
      res.status(500).json({
        status: false,
        message: "gagal ngambil data boss!",
        data: error.message,
      });
    }
  });

  // GET - untuk menampilkan data berdasarkan ID nye
  app.get("/mahasantri/:id", (req, res) => {
    try {
      const id = Number(req.params.id);
      const santri = mahaSantri.find((item) => item.id === id);

      if (!santri) {
        return res.status(404).json({
          status: false,
          message: "data santri tidak ditemukan boss!",
        });
      }

      res.status(200).json({
        status: true,
        message: "data santri berhasil di temukan boss!",
        data: santri,
      });
    } catch (error) {
      res.status(500).json({
        status: false,
        message: "gagal mencari santri boss!",
        data: error.message,
      });
    }
  });

  // POST - Register / tambah mahaSantri baru dengan password yang di-hash bcrypt
  app.post("/mahasantri/register", async (req, res) => {
    try {
      const { nama, jurusan, email, password } = req.body;

      if (!nama || !jurusan || !email || !password) {
        return res.status(400).json({
          status: false,
          message: "nama, jurusan, email, dan password wajib diisi boss!",
        });
      }

      const emailSudahAda = mahaSantri.find((item) => item.email === email);
      if (emailSudahAda) {
        return res.status(409).json({
          status: false,
          message: "email sudah terdaftar boss!",
        });
      }

      const hashedPassword = await bcrypt.hash(password, saltRounds);
      const idBaru =
        mahaSantri.length > 0 ? mahaSantri[mahaSantri.length - 1].id + 1 : 1;

      const santriBaru = {
        id: idBaru,
        nama,
        jurusan,
        email,
        password: hashedPassword,
      };

      mahaSantri.push(santriBaru);

      res.status(201).json({
        status: true,
        message: "berhasil register santri baru boss!",
        data: santriBaru,
      });
    } catch (error) {
      res.status(500).json({
        status: false,
        message: "gagal register santri boss!",
        data: error.message,
      });
    }
  });

  // POST - Login menggunakan email dan password (bcrypt.compare)
  app.post("/mahasantri/login", async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          status: false,
          message: "email dan password wajib diisi boss!",
        });
      }

      const santri = mahaSantri.find((item) => item.email === email);

      if (!santri || !santri.password) {
        return res.status(404).json({
          status: false,
          message: "email tidak ditemukan boss!",
        });
      }

      const isMatch = await bcrypt.compare(password, santri.password);

      if (!isMatch) {
        return res.status(401).json({
          status: false,
          message: "password salah boss!",
        });
      }

      res.status(200).json({
        status: true,
        message: "login berhasil boss!",
        data: {
          id: santri.id,
          nama: santri.nama,
          jurusan: santri.jurusan,
          email: santri.email,
        },
      });
    } catch (error) {
      res.status(500).json({
        status: false,
        message: "gagal login boss!",
        data: error.message,
      });
    }
  });
};
