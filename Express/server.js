const express = require('express');
const mariadb = require('mariadb');
const cors = require('cors');
const bcrypt = require('bcrypt');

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

app.get('/hash/:password', async (req, res) => {
  const password = req.params.password;
  const salt = 10;

  bcrypt.hash(password, salt, (err, hash) => {
    if (err) {
        console.log(err);
        return;
    }
    res.send(hash);
});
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

app.post('/getUserById', async (req, res) => {
  const id = req.body.id;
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

// Fonction qui permet de se connecter.
app.post('/Login', async (req, res) => {
  
  // On récupère les identifiants
  const email = req.body.email;
  const password = req.body.password;

  let conn
  try {
    conn = await pool.getConnection()
    const [rows] = await conn.query('SELECT * FROM users WHERE email = ?;', [email])
    console.log(rows);

    /* La c'est le test du mdp hashé
    if(rows.password == password){
      res.json(rows);
    } else{
      res.send(false);
    }*/

    bcrypt.compare(password, rows.password, (err, result) => {
      if (err) {
        console.error('Error comparing passwords:', err);
        return;
      }
      if (result) {
          console.log('Passwords match! User authenticated.');
          res.json(rows);
      } else {
          console.log('Passwords do not match! Authentication failed.');
          res.send(false);
      }
    });

    
  } catch (err) {
    console.error(err)
    res.status(500).send('Erreur serveur')
  } finally {
    if (conn) conn.release()
  }
});

// Démarrage du serveur Express
app.listen(port, () => {
  console.log(`Serveur Express lancé sur http://localhost:${port}`);
});
