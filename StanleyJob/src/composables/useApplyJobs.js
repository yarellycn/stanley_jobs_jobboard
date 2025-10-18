import { useNotifications } from "@/composables/useNotifications";
import { cookies } from "@/composables/cookies";
import { ref } from "vue";
import { APIapplyToJob, APIapplyAnonymous } from "@/api/useApply.js";

export function useApplyJobs() {
  const { add } = useNotifications();
  const { logged } = cookies();

  const showAnonForm = ref(false);
  const currentJobId = ref(null);

  // Application pour utilisateur connecté ou ouverture du formulaire anonyme
  const applyToJob = async (jobId) => {
    if (!jobId) return add({ type: "error", message: "Invalid job ID." });

    // Si pas connecté → ouvre le formulaire anonyme
    if (!logged.value) {
      currentJobId.value = jobId;
      showAnonForm.value = true;
      return;
    }

    try {
      await APIapplyToJob(jobId);
      add({ type: "success", message: "Application submitted." });
    } catch (err) {
      if (err.response?.status === 409)
        add({ type: "error", message: "You already applied for the job." });
      else
        add({ type: "error", message: "Network error while applying." });
    }
  };

  // Application anonyme
  const applyAnonymous = async (jobId, email, firstName, lastName) => {
    if (!jobId || !email || !firstName || !lastName)
      return add({ type: "error", message: "All fields are required." });

    try {
      const data = await APIapplyAnonymous(jobId, email, firstName, lastName);
      add({ type: "success", message: data.message });
      showAnonForm.value = false;
      currentJobId.value = null;
    } catch (err) {
      if (err.response?.status === 409)
        add({ type: "error", message: "This email has already applied for this job." });
      else if (err.response?.status === 400)
        add({ type: "error", message: err.response.data.message });
      else
        add({ type: "error", message: "Network error while applying." });
    }
  };

  const closeAnonForm = () => {
    showAnonForm.value = false;
    currentJobId.value = null;
  };

  return {
    applyToJob,
    applyAnonymous,
    showAnonForm,
    currentJobId,
    closeAnonForm,
  };
}
