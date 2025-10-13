// server.js
const express = require('express');
const mariadb = require('mariadb');
const cors = require('cors');
const bcrypt = require("bcrypt");

const app = express();
const port = 3000;

app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json())

// Création du pool de connexions
// Ici en local
const pool = mariadb.createPool({
  host: 'localhost',
  user: 'node',
  password: '1234',
  database: 'job_board',
  connectionLimit: 5, // nombre max de connexions simultanées
  port: 3306
});

// Test de la connexion au démarrage du serveur
pool.getConnection()
  .then(conn => {
    console.log('Connecté à MariaDB !');
    conn.release();
  })
  .catch(err => {
    console.error('Erreur de connexion à MariaDB:', err);
  });


// Récupère touts les utilisateurs
app.get('/users', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query('SELECT * FROM users');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erreur serveur');
  } finally {
    if (conn) conn.release();
  }
});

app.post('/signup', async (req, res) => {
  const {first_name, last_name, email, password, birthdate} = req.body;
  const role = 0;
  const saltRounds = 10;    //How many times the hashing will be executed
  const hashedPassword = await bcrypt.hash(password, saltRounds)

  let conn
  try {
    conn = await pool.getConnection()
    const result = await conn.query(`INSERT INTO users (first_name, last_name, email, password, birthdate, role) VALUES (?, ?, ?, ?, ?, ?);`,[first_name, last_name, email, hashedPassword, birthdate, role])
  //res.json(result);
  } catch (err) {
    console.error(err)
    res.status(500).send('Erreur serveur')
  } finally {
    if (conn) conn.release()
  }
});

// Récupère toutes les annonces
app.get('/advertisements', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query('SELECT * FROM advertisements');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erreur serveur');
  } finally {
    if (conn) conn.release();
  }
});



// Démarrage du serveur Express
app.listen(port, () => {
  console.log(`Serveur Express lancé sur http://localhost:${port}`);
});