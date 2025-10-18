// src/composables/userAPI.js
import { ref } from "vue";
import UserAPI from "@/api/user.js";

export function userAPI() {
  const signupOpen = ref(false);

  function signupState() {
    signupOpen.value = !signupOpen.value;
  }

  async function register(user) {
    try {
      const result = await UserAPI.register(user);
      return result;
    } catch (e) {
      console.log(e);
    }
  }

  async function update(id, user) {
    try {
      const result = await UserAPI.update(id, user);
      return result;
    } catch (e) {
      console.log(e);
    }
  }

  return {
    register,
    update,
    signupOpen,
    signupState
  };
}
