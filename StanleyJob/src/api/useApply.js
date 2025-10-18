import axios from "axios";


// insert loggin account
export async function APIapplyToJob(jobId) {
  try {
    const res = await axios.post(`http://localhost:3000/apply/${jobId}`,
    {},
    { withCredentials: true });
    return res.data;
  } catch (error) {
    throw error;
  }
}


// insert anon users 
export async function APIapplyAnonymous(jobId, email, firstName, lastName) {
  try {
    const res = await axios.post(`http://localhost:3000/apply/public/${jobId}`, {
      email,
      first_name: firstName,
      last_name: lastName,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
}
