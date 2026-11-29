const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Halo, Mahasiswa!");
});

app.use(express.json());

let mhs = [{ id: 1, nama: "Sari" } ,
             {id: 2, nama: "gany"}];


app.get("/mahasiswa", (req, res) => {
  res.json(mhs);
});
app.get("/mahasiswa/:id", (req, res) => {
  const m = mhs.find(x => x.id == req.params.id);
  if (!m) return res.status(404).json({ pesan: "Tidak ada" });
  res.json(m);
});

app.post("/mahasiswa", (req, res) => {
  mhs.push({ id: mhs.length + 1, ...req.body });
  res.status(201).json(mhs);
});

  
app.put("/mahasiswa/:id", (req, res) => {
  const index = mhs.findIndex(x => x.id == req.params.id);
  if (index === -1) return res.status(404).json({ pesan: "Tidak ada" });

  mhs[index] = { ...mhs[index], ...req.body, id: mhs[index].id };
  res.status(200).json(mhs[index]);
});


app.delete("/mahasiswa/:id", (req, res) => {
  const ada = mhs.some(x => x.id == req.params.id);
  if (!ada) return res.status(404).json({ pesan: "Tidak ada" });

  mhs = mhs.filter(x => x.id != req.params.id);
  res.status(200).json({ pesan: "Berhasil dihapus", data: mhs });
});

app.listen(3000, () => {
  console.log("Jalan di :3000");
});
