import { useNotifications } from "@/composables/useNotifications";
import axios from "axios";


export function useApplyJobs() {

    // add: recup la fonction add de notifications
  const { add: addNotification } = useNotifications();

  const applyToJob = async (jobId) => {


    if (!jobId) return addNotification({ type: "error", message: "Invalid job ID." });

    try {
      const res = await axios.post(`http://localhost:3000/apply/${jobId}`, 
        {},
        { withCredentials: true });
      
      addNotification({ type: "success", message: "Application submitted." });
    } catch (err) {
      if (err.response.status === 409)
        addNotification({ type: "error", message: "You already applied for the job." });
      else
        addNotification({ type: "error", message: "Network error while applying." });

    }
  };

  

  return { applyToJob };
}
