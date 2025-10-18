import axios from "axios";

export async function APIgetJobs() {
  try {
    const res = await axios.get("http://localhost:3000/search", {
      withCredentials: true,
    });
    return res.data;
  } catch (error) {
    console.error("Erreur lors du fetch des jobs :", error);
    throw error;
  }
}
