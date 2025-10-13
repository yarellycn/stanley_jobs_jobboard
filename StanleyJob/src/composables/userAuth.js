import { ref } from 'vue';
import {login, logout} from '@/api/loginUser.js'
import { useNotifications } from '@/composables/useNotifications.js'
const { add } = useNotifications()

export function userAuth() {

  const user = ref(null);

  async function auth(email, password) {
    try {
      const data = await login(email, password)  // data est un tableau
      add(data);
    } catch (e) {
      add({title:"Error", message: "Error:", e});
    }

  }

  async function userLogout() {
    try {
      const data = await logout()  // data est un tableau
      add(data);
    } catch (e) {
      add({title:"Error", message: "Error:", e});
    }

  }

  return { auth, userLogout, user }
}
