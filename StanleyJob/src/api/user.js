import axios from "axios";

const BASE_URL="http://localhost:3000"

function mapper(user) {
  const {
    lastname: last_name,
    firstname: first_name,
    email,
    birthdate,
    password
  } = user

  return { last_name, first_name, email, birthdate, password }
}

export async function register(user) {

  try {
    const result = await axios.post(`${BASE_URL}/signup`, mapper(user))
    console.log(result.data);
    return result.data;
  } catch (error) {
    console.error('Erreur API login:', error)
    throw error
  }
}

export async function update(id, user) {

  try {
    const result = await axios.put(`${BASE_URL}/user`, {
      id,
      ...user
    },  {withCredentials: true})
    return result.data;
  } catch (error) {
    return {title: "Error", message: "Server error"};
  }
}

export async function getApplications() {
  try {
    const res = await axios.get("http://localhost:3000/getApplications", {
      withCredentials: true,
    });
    return res.data;
  } catch (error) {
    console.error("Erreur lors du fetch des jobs :", error);
    throw error;
  }
  
}

export default { register, update, getApplications }