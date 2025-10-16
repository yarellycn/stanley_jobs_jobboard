import { useNotifications } from "@/composables/useNotifications";

export function useApplyJobs() {
  const { add: addNotification } = useNotifications();

  const applyToJob = async (jobId) => {


    if (!jobId) return addNotification({ type: "error", message: "Invalid job ID." });

    try {
      const res = await fetch(`http://localhost:3000/apply/${jobId}`, {
        method: "POST",
        credentials: "include"
      });
      
      if (!res.ok) {
        return addNotification({ type: "error", message: "You already applying for the job." });
      }
      addNotification({ type: "success", message: "Application submitted." });
    } catch (err) {
      addNotification({ type: "error", message: "Network error while applying." });
    }
  };

  

  return { applyToJob };
}
