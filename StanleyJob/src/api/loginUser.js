import axios from 'axios'

// Fonction pour se connecter
export async function login(email, password) {
  try {
    const result = await axios.post('http://localhost:3000/login', {
      email: email,
      password: password,
    }, {withCredentials: true})
    return result.data;
  } catch (error) {
    console.error('Erreur API login:', error)
    throw error
  }
}


// Fonction pour se déconnecter
export async function logout() {
  try {
    const result = await axios.get('http://localhost:3000/logout', {withCredentials: true})
    return result.data;
  } catch (error) {
    console.error('Erreur API login:', error)
    throw error
  }
}
