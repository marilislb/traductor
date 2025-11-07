import express from "express";
import cors from "cors";
import { db } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/palabras", (req, res) => {
  db.query("SELECT * FROM palabras", (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

app.post("/palabras", (req, res) => {
  const { palabra, traduccion } = req.body;
  db.query(
    "INSERT INTO palabras (palabra, traduccion) VALUES (?, ?)",
    [palabra, traduccion],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Palabra agregada correctamente!" });
    }
  );
});

app.delete("/palabras/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM palabras WHERE id = ?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Palabra eliminada!" });
  });
});

app.listen(8800, () => {
  console.log("🚀 Servidor backend corriendo en puerto 8800");
});
