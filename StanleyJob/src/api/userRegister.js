import axios from "axios";

export async function APIregister(last_name, first_name, email, birthdate, password){
    console.log(last_name)
    try {
    const result = await axios.post("http://localhost:3000/signup", {
      last_name: last_name,
      first_name: first_name,
      email: email,
      birthdate: birthdate,
      password: password,
    })
    console.log(result.data);
    return result.data;
  } catch (error) {
    console.error('Erreur API login:', error)
    throw error
  }
}

