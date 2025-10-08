import axios from 'axios'

// Fonction pour se connecter
export async function login(email, password) {
  try {
    const { data } = await axios.post('http://localhost:3000/login', {
      email: email.value,
      password: password.value
    })

    return data
  } catch (error) {
    console.error('Erreur API login:', error)
    throw error
  }
}

// Test
export async function test(id) {
  try {
    const { data } = await axios.post('http://localhost:3000/login', {
      id: id.value,
    })

    return data
  } catch (error) {
    console.error('Erreur API login:', error)
    throw error
  }
}
