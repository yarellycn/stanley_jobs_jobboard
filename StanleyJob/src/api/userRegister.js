import axios from "axios";

export async function APIregister(last_name, first_name, email, birthdate, password){
    try {
    const result = await axios.post("http://localhost:3000/signup", {
      last_name: last_name,
      first_name: first_name,
      email: email,
      birthdate: birthdate,
      password: password,
    })
    return result.data;
  } catch (error) {
    throw error
  }
}

