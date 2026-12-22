import bcrypt from "bcrypt";
import { mahaSantri } from "../database/data.js";

const saltRounds = 10;

export const respond = (app) => {
  // GET - menampilkan semua data santri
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

  // GET - menampilkan data berdasarkan ID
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
        message: "data santri berhasil ditemukan boss!",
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

  // POST - menambahkan data santri (dengan opsional email & password)
  app.post("/mahasantri", async (req, res) => {
    try {
      const { nama, jurusan, email, password } = req.body;

      if (!nama || !jurusan) {
        return res.status(400).json({
          status: false,
          message: "nama dan jurusan wajib diisi boss!!",
        });
      }

      const newsantri = {
        id: mahaSantri.length
          ? Math.max(...mahaSantri.map((item) => item.id)) + 1
          : 1,
        nama,
        jurusan,
        ...(email && { email }),
        ...(password && { password: await bcrypt.hash(password, saltRounds) }),
      };

      mahaSantri.push(newsantri);

      res.status(201).json({
        status: true,
        message: "data santri berhasil ditambahkan boss!!",
        data: newsantri,
      });
    } catch (error) {
      res.status(500).json({
        status: false,
        message: "gagal menambahkan data boss!!",
        data: error.message,
      });
    }
  });

  // POST - Register santri baru dengan hash password (bcrypt)
  app.post("/mahasantri/register", async (req, res) => {
    try {
      const { nama, jurusan, email, password } = req.body;

      if (!nama || !jurusan || !email || !password) {
        return res.status(400).json({
          status: false,
          message: "nama, jurusan, email, dan password wajib diisi boss!!",
        });
      }

      const emailSudahAda = mahaSantri.find((item) => item.email === email);
      if (emailSudahAda) {
        return res.status(409).json({
          status: false,
          message: "email sudah terdaftar boss!!",
        });
      }

      const hashedPassword = await bcrypt.hash(password, saltRounds);
      const newsantri = {
        id: mahaSantri.length
          ? Math.max(...mahaSantri.map((item) => item.id)) + 1
          : 1,
        nama,
        jurusan,
        email,
        password: hashedPassword,
      };

      mahaSantri.push(newsantri);

      res.status(201).json({
        status: true,
        message: "register santri berhasil boss!!",
        data: newsantri,
      });
    } catch (error) {
      res.status(500).json({
        status: false,
        message: "gagal register santri boss!!",
        data: error.message,
      });
    }
  });

  // POST - Login santri menggunakan email & password (bcrypt.compare)
  app.post("/mahasantri/login", async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          status: false,
          message: "email dan password wajib diisi boss!!",
        });
      }

      const santri = mahaSantri.find((item) => item.email === email);
      if (!santri || !santri.password) {
        return res.status(404).json({
          status: false,
          message: "email tidak ditemukan boss!!",
        });
      }

      const isMatch = await bcrypt.compare(password, santri.password);
      if (!isMatch) {
        return res.status(401).json({
          status: false,
          message: "password salah boss!!",
        });
      }

      res.status(200).json({
        status: true,
        message: "login berhasil boss!!",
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
        message: "gagal login boss!!",
        data: error.message,
      });
    }
  });

  // PUT - mengubah data santri
  app.put("/mahasantri/:id", (req, res) => {
    try {
      const id = Number(req.params.id);
      const santri = mahaSantri.find((item) => item.id === id);

      if (!santri) {
        return res.status(404).json({
          status: false,
          message: "data santri tidak ditemukan boss!!",
        });
      }

      const { nama, jurusan } = req.body;

      if (!nama || !jurusan) {
        return res.status(400).json({
          status: false,
          message: "nama dan jurusan wajib diisi boss!!",
        });
      }

      santri.nama = nama;
      santri.jurusan = jurusan;

      res.status(200).json({
        status: true,
        message: "data santri berhasil diperbarui boss!!",
        data: santri,
      });
    } catch (error) {
      res.status(500).json({
        status: false,
        message: "data santri tidak dapat diperbarui boss!!",
        data: error.message,
      });
    }
  });

  // DELETE - menghapus data santri
  app.delete("/mahasantri/:id", (req, res) => {
    try {
      const id = Number(req.params.id);
      const index = mahaSantri.findIndex((item) => item.id === id);

      if (index === -1) {
        return res.status(404).json({
          status: false,
          message: "data santri tidak ditemukan boss!!",
        });
      }

      const deletesantri = mahaSantri.splice(index, 1);

      res.status(200).json({
        status: true,
        message: "data santri berhasil dihapus boss!!",
        data: deletesantri[0],
      });
    } catch (error) {
      res.status(500).json({
        status: false,
        message: "data santri gagal dihapus boss!!",
        data: error.message,
      });
    }
  });
};
