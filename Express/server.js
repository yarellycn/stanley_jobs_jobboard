// server.js
const express = require('express');
const mariadb = require('mariadb');
const cors = require('cors');

const app = express();
const port = 3000;


app.use(cors({
  origin: 'http://localhost:5173'
}));

// Pour lire du json
app.use(express.json())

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

app.post('/login', async (req, res) => {
  const { id } = req.body
  console.log(id);
  let conn
  try {
    conn = await pool.getConnection()
    const [rows] = await conn.query('SELECT * FROM users WHERE id = ?;', [id])
    res.json(rows);
  } catch (err) {
    console.error(err)
    res.status(500).send('Erreur serveur')
  } finally {
    if (conn) conn.release()
  }
});

app.post('/login', async (req, res) => {
  const { email, password } = req.body

  let conn
  try {
    conn = await pool.getConnection()
    const [rows] = await conn.query('SELECT * FROM users WHERE email = ?;', [email])
    res.json(rows);

    /*
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Utilisateur introuvable' })
    }

    const user = rows[0]
    const isValid = user.password === password

    if (!isValid) {
      return res.status(401).json({ success: false, message: 'Mot de passe incorrect' })
    }

    res.json({ success: true, user: { id: user.id, email: user.email } })
    */
  } catch (err) {
    console.error(err)
    res.status(500).send('Erreur serveur')
  } finally {
    if (conn) conn.release()
  }
})

// Démarrage du serveur Express
app.listen(port, () => {
  console.log(`Serveur Express lancé sur http://localhost:${port}`);
});
