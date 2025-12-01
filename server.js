const express = require("express");
const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const app = express();

// Monta o caminho correto para o arquivo database.db, independente do nome da pasta ou espaço
const dbPath = path.join(__dirname, "database", "database.db");
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Erro ao conectar no banco de dados:", err.message);
  } else {
    console.log("Conectado ao banco de dados SQLite em:", dbPath);
  }
});

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(__dirname));

// Rota raiz para teste
app.get("/", (req, res) => {
  res.send("Servidor funcionando! Rota raiz acessada com sucesso.");
});

// Rota de login
app.post("/login", (req, res) => {
  const { email, senha } = req.body;

  db.get(
    "SELECT * FROM usuarios WHERE email = ? AND senha = ?",
    [email, senha],
    (err, row) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      if (row) {
        res.json({ ok: true });
      } else {
        res.json({ ok: false });
      }
    }
  );
});

// Rota para listar produtos
app.get("/produtos", (req, res) => {
  db.all("SELECT * FROM produtos", (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em: http://localhost:${PORT}`);
});