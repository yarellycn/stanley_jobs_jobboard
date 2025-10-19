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
    console.error('Erreur API signup:', error)
    return {title: "Error", message: "Server error"};
  }
}

export async function updateUser(user) {

  try {
    const result = await axios.put(`${BASE_URL}/user`, user,
        { withCredentials: true })
    console.log(result.data);
    return result.data;
  } catch (error) {
    console.error('Erreur API updateUser:', error)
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

export async function updatePassword(passwordToVerify) {

  try {
    const result = await axios.put(`${BASE_URL}/user/password`, passwordToVerify,
        { withCredentials: true })
    console.log(result.data);
    return result.data;
  } catch (error) {
    console.error('Erreur API updatePassword:', error)
    throw error
  }
}

export async function deleteAccount(){
  try {
    const result = await axios.delete(`${BASE_URL}/user`, { withCredentials: true })
    console.log(result)
    return result.data;
  } catch (error) {
      console.error('Erreur API deleteAccount:', error)
    throw error
  }
}

export default { register, updateUser, updatePassword, deleteAccount, getApplications }
