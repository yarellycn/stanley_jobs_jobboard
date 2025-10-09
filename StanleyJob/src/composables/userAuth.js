import { ref } from 'vue';
import {login} from '@/api/loginUser.js'

export function userAuth() {

  const user = ref(null);

  async function auth(email, password) {

    try {
      const data = await login(email, password)  // data est un tableau
      user.value = data;
      //console.log(user.value);
      return true;
    } catch (e) {
      return false;
    }

  }

  return { auth, user }
}
