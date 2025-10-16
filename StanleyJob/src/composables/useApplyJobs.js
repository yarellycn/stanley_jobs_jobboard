import { useNotifications } from "@/composables/useNotifications";
import axios from "axios";


export function useApplyJobs() {

    // add: recup la fonction add de notifications
  const { add } = useNotifications();

  const applyToJob = async (jobId) => {


    if (!jobId) return add({ type: "error", message: "Invalid job ID." });

    try {
      const res = await axios.post(`http://localhost:3000/apply/${jobId}`, 
        {},
        { withCredentials: true });
      
      add({ type: "success", message: "Application submitted." });
    } catch (err) {
      if (err.response.status === 409)
        add({ type: "error", message: "You already applied for the job." });
      else
        add({ type: "error", message: "Network error while applying." });

    }
  };

  return { applyToJob };
}
