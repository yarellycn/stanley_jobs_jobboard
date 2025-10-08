// server.js
const express = require('express');
const mariadb = require('mariadb');
const cors = require('cors');

const app = express();
const port = 3000;


app.use(cors({
  origin: 'http://localhost:5173'
}));

// Création du pool de connexions
// Ici en local
const pool = mariadb.createPool({
  host: 'localhost',
  port: 3307,
  user: 'root',
  password: '',
  database: 'job_board',
  connectionLimit: 5 // nombre max de connexions simultanées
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
app.get('/getUsers', async (req, res) => {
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

// Récupère utilisateur selon son id
app.get('/getUser/:userId', async (req, res) => {
  const userId = req.params.userId;
  let conn;

  try {
    conn = await pool.getConnection();

    const [rows] = await conn.query('SELECT * FROM users WHERE id = ?', [userId]);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erreur serveur');
  } finally {
    if (conn) conn.release();
  }
});

// Paramètres : email & password -> retourne utilisateur
app.get('/getUserLogin/:email/pass/:password', async (req, res) => {
  const email = req.params.email;
  const password = req.params.password;
  let conn;
  try {
    conn = await pool.getConnection();

    const [rows] = await conn.query('SELECT * FROM users WHERE email = ? AND password = ?;', [email, password]);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erreur serveur');
  } finally {
    if (conn) conn.release();
  }
});

// Paramètres : email -> retourne utilisateur
app.get('/getUserEmail/:email', async (req, res) => {
  const email = req.params.email;
  const password = req.params.password;
  let conn;
  try {
    conn = await pool.getConnection();

    const [rows] = await conn.query('SELECT * FROM users WHERE email = ?;', [email]);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erreur serveur');
  } finally {
    if (conn) conn.release();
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
