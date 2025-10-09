import axios from 'axios'

// Fonction pour se connecter
export async function login(email, password) {
  try {
    const data = await axios.post('http://localhost:3000/login', {
      email: email,
      password: password,
    })

    return data.data;
  } catch (error) {
    console.error('Erreur API login:', error)
    throw error
  }
}

export async function test(id) {
  try {
    const data = await axios.post('http://localhost:3000/login', {
      id: id,
    })
    return data.data
  } catch (error) {
    console.error(error)
    throw error
  }
}
