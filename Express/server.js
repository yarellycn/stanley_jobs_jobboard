const express = require('express');
const mariadb = require('mariadb');
const cors = require('cors');
const bcrypt = require('bcrypt');

const app = express();
const port = 3000;


app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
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


app.get('/', async (req,res) =>{
res.send("Santley's Job - Express Js server.")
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

// Login
app.post('/Login', async (req, res) => {
  const { email, password } = req.body;
  console.log(password);
  let conn;
  try {
    conn = await pool.getConnection();

    // Retrieve user by email
    const [rows] = await conn.query('SELECT * FROM users WHERE email = ?;', [email]);

    if (rows.length === 0) {
      console.log('User not found');
      res.json({type:"Error", message: "User not found."});
    }

    const user = rows;

    // Compare hashed password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      console.log('Passwords do not match! Authentication failed.');
      res.json({type:"Error", message: "Wrong password."});
      res.end()
    }
    // Set user info cookie
    const userInfo = {
      email: user.email,
      first_name: user.first_name,
      last_name: user.last_name
    };

    res.cookie('user', JSON.stringify(userInfo), {
      httpOnly: false,
      secure: true,
      sameSite: 'Strict',
      maxAge: 24 * 60 * 60 * 1000
    });
    
    // Set logged info cookie
    const loggedInfo = {
      logged: true
    };

    res.cookie('logged', JSON.stringify(loggedInfo), {
      httpOnly: false,
      secure: true,
      sameSite: 'Strict',
      maxAge: 24 * 60 * 60 * 1000
    });

    //Conexion success
    res.json({type:"Connected", message: "Succesfully connected."});
    res.end()
  } catch (err) {
    console.error('Server error:', err);
    res.json({type:"Error", message: "Server error."});
    res.end()
  } finally {
    if (conn) conn.release();
  }
});

app.get('/logout', async(req, res)=> {
  res.clearCookie("user");
  res.json({type:"Deconnected", message: "Succesfully deconnected."});
  res.end()
});

// Démarrage du serveur Express
app.listen(port, () => {
  console.log(`Serveur Express lancé sur http://localhost:${port}`);
});
