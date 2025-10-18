import { ref, onMounted, watch } from "vue";
import normal from "@/assets/Stanley_shrug.png";
import question from "@/assets/Stanley_question.png";
import { APIgetJobs } from "@/api/useSearch.js";

export function useSearch() {
  const jobs = ref([]);
  const searchQuery = ref("");
  const filteredJobs = ref([]);
  const stanley = ref(normal);

  const fetchJobs = async () => {
    try {
      const data = await APIgetJobs();
      jobs.value = data;
      filteredJobs.value = data;
    } catch (err) {
      console.error("Erreur lors du fetch:", err);
    }
  };

  onMounted(fetchJobs);

  watch(searchQuery, (newQuery) => {
    const query = (newQuery || "").toLowerCase();
    filteredJobs.value = jobs.value.filter((job) => {
      const title = (job.jobTitle || job.title || "").toLowerCase();
      const company = (job.company || job.employer || "").toLowerCase();
      return title.includes(query) || company.includes(query);
    });

    stanley.value = filteredJobs.value.length > 0 ? normal : question;
  });

  return { jobs, searchQuery, filteredJobs, stanley, fetchJobs };
}
