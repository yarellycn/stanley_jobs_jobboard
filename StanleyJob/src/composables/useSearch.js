import { ref, onMounted, watch } from "vue";
import normal from "@/assets/Stanley_shrug.png";
import question from "@/assets/Stanley_question.png";
import axios from "axios";

export function useSearch() {
  const jobs = ref([]);
  const searchQuery = ref("");
  const filteredJobs = ref([]);
  const stanley = ref(normal);

  const fetchJobs = async () => {
    try {
      const res = await axios.get("http://localhost:3000/search", {
        withCredentials: true, 
      });
      jobs.value = res.data;
      filteredJobs.value = jobs.value;
    } catch (err) {
      console.error("Erreur lors du fetch:", err);
    }
  };

  // window onload
  onMounted(fetchJobs);

  // watch sert a observer les changements de la searchquery et maj de la liste
  watch(searchQuery, (newQuery) => {
    const querry = (newQuery || "").toLowerCase();
    filteredJobs.value = jobs.value.filter((job) => {
      const title = (job.jobTitle || job.title || "").toLowerCase();
      const company = (job.company || job.employer || "").toLowerCase();
      return title.includes(querry) || company.includes(querry);
    });
    stanley.value = filteredJobs.value.length > 0 ? normal : question;
  });

  return { jobs, searchQuery, filteredJobs, stanley, fetchJobs };
}