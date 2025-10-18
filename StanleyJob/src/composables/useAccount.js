// StanleyJob/src/composables/useAccount.js
import { ref } from "vue";
import { tokenValid } from '@/api/authService'
import { cookies } from '@/composables/cookies'
import { useNotifications } from '@/composables/useNotifications'

const { add } = useNotifications();
const { isLogged } = cookies();

const showAccount = ref(false);

export function useAccount() {
  async function accountState() {
    // Si déjà ouvert, on ferme
    if (showAccount.value) {
      showAccount.value = false;
      return;
    }

    // Vérifier seulement si l'utilisateur est connecté (token valide)
    if (await tokenValid()) {
      showAccount.value = true;  
    } else {
      isLogged();
      add({title: 'Error', message: 'You must be logged in to access your account.'});
    }
  }
  
  return { showAccount, accountState };
}