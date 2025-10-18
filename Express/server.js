const express = require('express');
const mariadb = require('mariadb');
const cors = require('cors');
const bcrypt = require('bcrypt');

const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');

require('dotenv').config();
const http = require('http');


const app = express();
const port = 3000;
const SECRET = process.env.SECRET_KEY;

app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}), cookieParser());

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
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(password, saltRounds)

  let conn
  try {
    conn = await pool.getConnection()
    const result = await conn.query(`INSERT INTO users (first_name, last_name, email, password, birthdate, role) VALUES (?, ?, ?, ?, ?, ?);`,[first_name, last_name, email, hashedPassword, birthdate, role])
    console.log(result);
    res.send(true);
  } catch (err) {
    console.error(err)
    res.send(false);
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
    
        // Set jwt
        const token = jwt.sign({ id: user.id, email: user.email, role: user.role },  process.env.SECRET_KEY, { expiresIn: '1d' });

        res.cookie("token", token, {
          httpOnly: true,
          secure: true,
          sameSite: "strict",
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
    if (conn) conn.release();
  }
});

app.get('/logout', async(req, res)=> {
  res.clearCookie("user");
  res.clearCookie("token");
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
      JOIN companies ON advertisements.company_id = companies.id
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur lors de la récupération des annonces' });
  }
});

// Vérifie si le token est toujours valide, retourne true ou false
app.get('/tokenValid', (req, res) => {
  const token = req.cookies.token;
  if (!token) {
    return res.send(false);
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    return res.send(true);
  } catch (err) {
    return res.send(false);
  }
});

// Vérifie le role de l'utilisateur, retounne le role ou null
app.get('/getRole', (req, res) => {
  const token = req.cookies.token;
  if (!token) {
    return res.json(null);
  }
  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    return res.json(decoded.role);
  } catch (err) {
    return res.json(null);
  }
});

app.get("/protected", (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ error: "Token manquant" });
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);

    // Si la vérification réussit, on a accès aux infos du user
    res.json({
      message: "Token valide ",
      user: decoded
    });

  } catch (err) {
    // Si le token est expiré ou invalide
    res.status(401).json({ error: "Token invalide ou expiré " });
  }
});

// Postuler à une annonce

app.post('/apply/:id', async (req, res) => {
  const token = req.cookies.token;
  // si pas connecté renvoi erreur (a patch en affichant un form pour postuler malgré pas connecté)
  if (!token) return res.status(401).json({ title: "You must be logged in" });

  let conn;
  try {
    const decoded = jwt.verify(token, SECRET);
    const userId = decoded.id;
    const adId = req.params.id;

    conn = await pool.getConnection();

    // Vérifier si l'apply existe déjà
    const existing = await conn.query(
      'SELECT * FROM applications WHERE user_id = ? AND advertisements_id = ?',
      [userId, adId]
    );
    // verifie si ya doublon
    if (existing.length > 0) {
      return res.status(409).json({ title: "Already applied", message: "You already applied to this job." });
    }

    // Insérer la candidature
    await conn.query(
      'INSERT INTO applications (user_id, advertisements_id, application_date, statut) VALUES (?, ?, NOW(), 1)',
      [userId, adId]
    );

    res.json({ title: "Applied", message: "Application submitted." });

  } catch (err) {
    console.error('Error on apply:', err);
    res.status(500).json({ title: "Error", message: "Server error." });
  } finally {
    if (conn) conn.release();
  }
});

// Postuler de manière anonyme (sans être connecté)
app.post('/apply/public/:id', async (req, res) => {
  const { email, first_name, last_name } = req.body;
  const adId = req.params.id;

  if (!email || !first_name || !last_name) {
    return res.status(400).json({ title: "Error", message: "All fields are required." });
  }

  let conn;
  try {
    conn = await pool.getConnection();

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await conn.query('SELECT * FROM users WHERE email = ?', [email]);
    
    let userId;
    
    if (existingUser.length > 0) {
      // L'utilisateur existe déjà
      userId = existingUser[0].id;
    } else {
      // Créer un nouvel utilisateur sans mot de passe (compte temporaire)
      const result = await conn.query(
        'INSERT INTO users (first_name, last_name, email, password, role) VALUES (?, ?, ?, ?, ?)',
        [first_name, last_name, email, '', 0]
      );
      userId = Number(result.insertId);
    }

    // Vérifier si l'application existe déjà
    const existingApplication = await conn.query(
      'SELECT * FROM applications WHERE user_id = ? AND advertisements_id = ?',
      [userId, adId]
    );

    if (existingApplication.length > 0) {
      return res.status(409).json({ 
        title: "Already applied", 
        message: "This email has already applied to this job." 
      });
    }

    // Insérer la candidature
    await conn.query(
      'INSERT INTO applications (user_id, advertisements_id, application_date, statut) VALUES (?, ?, NOW(), 1)',
      [userId, adId]
    );

    res.json({ 
      title: "Applied", 
      message: "Application submitted successfully." 
    });

  } catch (err) {
    console.error('Error on public apply:', err);
    res.status(500).json({ title: "Error", message: "Server error." });
  } finally {
    if (conn) conn.release();
  }
});

// Démarrage du serveur Express
app.listen(port, () => {
  console.log(`Serveur Express lancé sur http://localhost:${port}`);
});