import { ref } from 'vue';
import {login, logout} from '@/api/loginUser.js'
import { useNotifications } from '@/composables/useNotifications.js'
import { cookies } from '@/composables/cookies.js';
const {isLogged, logged} = cookies();
const { add } = useNotifications()

export function userAuth() {

  async function auth(email, password) {
    try {
      const data = await login(email, password)  // data est un tableau
      add(data);
      isLogged();
    } catch (e) {
      add({title:"Error", message: "Error:", e});
    }
  }

  async function userLogout() {
    try {
      const data = await logout()  // data est un tableau
      add(data);
      isLogged();
    } catch (e) {
      add({title:"Error", message: "Error:", e});
    }

  }

  return { auth, userLogout }
}
