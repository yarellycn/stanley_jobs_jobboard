const express = require('express');
const mariadb = require('mariadb');
const cors = require('cors');
const bcrypt = require('bcrypt');

require('dotenv').config();
const http = require('http');


const app = express();
const port = 3000;


app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));

// Pour lire du json
app.use(express.json())

// Création du pool de connexions
// Ici en local
const pool = mariadb.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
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

app.get('/env', async (req, res) => {
  console.log(process.env.BASE_URL);
});


// Fontcion qui permet de donner un mdp hashé, pour debug surtout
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

    bcrypt.compare(password, rows.password, (err, result) => {
      if (err) {
        console.error('Error comparing passwords:', err);
        return;
      }
      if (result) {
          console.log('Passwords match! User authenticated.');
          //Ici ajouter le tojen jswt ou jsp quoi
          res.send(true);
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