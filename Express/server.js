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

//Add a new user to the data base
app.post('/signup', async (req, res) => {
  const {first_name, last_name, email, password, birthdate} = req.body;
  const role = 0;
  const saltRounds = 10;          //How many times the hashing will be executed
  const hashedPassword = await bcrypt.hash(password, saltRounds)          //Hash the password

  let conn
  try {
    conn = await pool.getConnection()
    const result = await conn.query(`INSERT INTO users (first_name, last_name, email, password, birthdate, role) VALUES (?, ?, ?, ?, ?, ?);`,[first_name, last_name, email, hashedPassword, birthdate, role])
    res.status(200);
  } catch (err) {
    console.error(err)
    res.status(500).send('Erreur serveur')
  } finally {
    if (conn) conn.release()
  }
});

//Edit a user's information on the data base
app.put('/user', async (req, res) => {
  const {id, first_name, last_name, email, birthdate} = req.body;

  let conn
  try {
    conn = await pool.getConnection()
    const result = await conn.query(`UPDATE users SET first_name = ?, last_name = ?, email = ?, birthdate = ? WHERE id = ?;`,[first_name, last_name, email, birthdate, id])
    res.status(200);
  } catch (err) {
    console.error(err)
    res.status(500).send('Erreur serveur')
  } finally {
    if (conn) conn.release()
  }
})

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


// Login
app.post('/Login', async (req, res) => {
  const { email, password } = req.body;
  console.log("Login attempt with password:", password)
  let conn;
  try {
    conn = await pool.getConnection();

    // Retrieve user by email
    const rows = await conn.query('SELECT * FROM users WHERE email = ?;', [email]);

    if (rows.length === 0) {
      console.log('User not found');
      res.json({title:"Error", message: "User not found."});
      res.end();
    } else{

      const user = rows[0];
  
      // Compare hashed password
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        console.log('Passwords do not match! Authentication failed.');
        res.json({title:"Error", message: "Wrong password."});
        res.end()
      } else{

        // Set user info cookie
        const userInfo = {
          id: user.id,
          email: user.email,
          first_name: user.first_name,
          last_name: user.last_name,
          birthdate: user.birthdate
        };
    
        res.cookie('user', JSON.stringify(userInfo), {
          httpOnly: false,
          secure: true,
          sameSite: 'Strict',
          maxAge: 7 * 24 * 60 * 60 * 1000
        });
    
        //Conexion success
        res.json({title:"Connected", message: "Succesfully connected."});
        res.end()
      }
    }

  } catch (err) {
    console.error('Server error:', err);
    res.json({title:"Error", message: "Server error."});
    res.end()
  } finally {
    if (conn) conn.release()
  }
});

// Fonction qui permet de se connecter.
app.post('/login', async (req, res) => {
  
  // On récupère les identifiants
  const email = req.body.email;
  const password = req.body.password;

  let conn
  try {
    conn = await pool.getConnection()
    const [row] = await conn.query('SELECT * FROM users WHERE email = ?;', [email])
    console.log(row);

    bcrypt.compare(password, row.password, (err, result) => {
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

app.get('/logout', async(req, res)=> {
  res.clearCookie("user");
  res.json({title:"Disconnected", message: "Succesfully disconnected."});
  res.end()
});

//search bar

app.get('/search', async (req, res) => {
  try {
    const rows = await pool.query(`SELECT 
        advertisements.id,
        advertisements.title AS jobTitle,
        advertisements.description AS details,
        advertisements.salary,
        advertisements.start_date,
        companies.name AS company
      FROM advertisements
      JOIN companies ON advertisements.compagny_id = companies.id
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur lors de la récupération des annonces' });
  }
});

app.get('/post')


// Démarrage du serveur Express
app.listen(port, () => {
  console.log(`Serveur Express lancé sur http://localhost:${port}`);
});