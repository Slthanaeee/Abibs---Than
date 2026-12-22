import bcrypt from "bcrypt";
import { mahaSantri } from "../database/data.js";

export const respond = (app) =>{ 

    //get - ini untuk menampilkan data semua santrinya
    app.get("/mahasantri", (req, res) => {

        try {
            res.status(200).json({ status:true, message:"berhasil ngambil data nih boss!", data:mahaSantri });
        } catch (error) {
            res.status(500).json({ status:false, message:"gagal ngambil data boss!", data:error.message });
        }
    });

    //get - ini untuk menampilkan data berdasarkan ID nye
    app.get("/mahasantri/:id", (req, res) => {
    
        try {
            const id = Number(req.params.id);
            const santri = mahaSantri.find(item => item.id === id);
            
            if (!santri) {
                return res.status(404).json({ status:false, massage:"data santri tidak ditemukan boss!",});
            }
            
            res.status(200).json({ status:true, massage:"data santri berhasil di temukan boss!", data:santri });
            
        } catch (error) {
            res.status(500).json({ status:false, massage:"gagal mencari santri boss!", data:error.massage });
        }
    });

    //post - ini untuk menambahkan data santri
    app.post("/mahasantri", (req, res) => {
        try {
            const { nama, jurusan } = req.body;
            
            if (!nama || ! jurusan) {
                return res.status(400).json({ status:false, message: "nama dan jurusan wajib di isi boss!!" });
            }
            
            const newsantri = {
                id: mahaSantri.length ? Math.max(...mahaSantri.map(item => item.id)) + 1 : 1,
                nama: nama,
                jurusan: jurusan
            };
            
            mahaSantri.push(newsantri);
            
            res.status(200).json({ status:true, massage:"data santri berhasil ditambahkan boss!!", data:newsantri });
        } catch (error) {
            res.status(500).json({ status:true, massage:"gagal menambahkan data boss!!", data:error.massage });
        }
    });

    //put - ini untuk mengubah data santri
    app.put("/mahasantri/:id", (req, res) => {
        try {
            const id = Number(req.params.id);
            const santri = mahaSantri.find(item => item.id === id);
            
            if (!santri) {
                return res.status(404).json({ status:false, massage:"data santri tidak ditemukan bosss!!", });
            }
            
            const { nama, jurusan } = req.body;
            
            if (!nama || !jurusan) {
                return res.status(400).json({ status:false, massage:"nama dan jurusan wajib di isi boss!!" });
            }
            
            santri.nama = nama;
            santri.jurusan = jurusan;
            
            res.status(200).json({ status:true, massage: "data santri berhasil diperbarui boss!!", data:santri });
        } catch (error) {
            res.status(500).json({ status:false, massage:"data santri tidak dapat di perbarui bosss!!", data: error.massage });
        }
    });

    //delete -  ini untuk menghapus data santrii
    app.delete("/mahasantri/:id", (req, res) =>{
        try {
            const id = Number(req.params.id);
            const index = mahaSantri.findIndex(item => item.id === id);

            if (index === -1) {
                return res.status(404).json({ status:false, massage: "data santri tidak ditemukan boss!!" });
            }

            const deletesantri = mahaSantri.splice(index, 1);

            res.status(200).json({ status: true, massage:"data santri berhasil di hapus boss!!", data:deletesantri[0] });
        } catch (error) {
            res.status(500).json({ status:false, massage:"data santri gagal di hapus bosss!!", data:error.massage });
        }
    });

}
