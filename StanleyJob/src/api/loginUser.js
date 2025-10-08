import axios from 'axios'

const API_URL = 'http://localhost:3000'

// Fonction pour récupérer un utilisateur par email
export async function getUserByEmail(email) {
  try {
    const { data } = await axios.get('http://localhost:3000/getUserByEmail/alice.johnson@example.com')
    return data
  } catch (error) {
    console.error('Erreur API getUserByEmail:', error)
    throw error
  }
}
