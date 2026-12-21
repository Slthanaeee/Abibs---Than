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

}