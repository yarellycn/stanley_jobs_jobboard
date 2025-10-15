import axios from 'axios'

// Fonction pour se connecter
export async function tokenValid() {
  try {
    const result = await axios.get('http://localhost:3000/tokenValid', {withCredentials: true})
    return result.data;
  } catch (error) {
    console.error('Erreur API login:', error)
    throw error
  }
}

// Fonction pour se déconnecter
export async function getRole() {
  try {
    const result = await axios.get('http://localhost:3000/getRole', {withCredentials: true})
    return result.data;
  } catch (error) {
    console.error('Erreur API login:', error)
    throw error
  }
}
