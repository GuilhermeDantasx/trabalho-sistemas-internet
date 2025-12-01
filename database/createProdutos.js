const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Garante o caminho correto para o banco de dados
const dbPath = path.join(__dirname, 'database.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  // Cria tabela produtos se não existir
  db.run(`
    CREATE TABLE IF NOT EXISTS produtos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      preco REAL NOT NULL
    )
  `);

  // Insere alguns produtos para teste
  db.run(`
    INSERT INTO produtos (nome, preco) VALUES
    ('Produto A', 10.99),
    ('Produto B', 23.50),
    ('Produto C', 5.00)
  `);

  console.log("Tabela 'produtos' criada e dados inseridos!");
});

db.close();
