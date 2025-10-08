import { ref } from 'vue';
import {getUserByEmail} from '@/api/loginUser.js'

export function userAuth() {
  const error = ref(null);
    const user = ref(null);

  async function auth(email, password) {
    if (!email || !password) {
      error.value = 'Email et mot de passe requis';
      return false;
    }
    error.value = null

try {
  const data = await getUserByEmail(email)  // data est un tableau
  user.value = data.value;
  return true;
} catch (e) {
  error.value = 'Email ou mot de passe incorrect'
  return false;
}

  }

  return { auth, user, error }
}
