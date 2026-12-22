import express from "express";
import { respond } from "./response/response.js";

const app = express()
const port = 5000

app.use(express.json());

//ini untuk memanggil crud nya dari respond.js
respond(app);

app.listen(port, () => {
  console.log(`server berjalan di port ${port}`)
})