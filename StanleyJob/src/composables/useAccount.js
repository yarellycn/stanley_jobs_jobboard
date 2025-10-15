import { ref } from "vue";
import {tokenValid, getRole} from '@/api/authService'
import {cookies} from '@/composables/cookies'
import { useNotifications } from '@/composables/useNotifications'
const { add } = useNotifications();
const { isLogged } = cookies();

const showAccount = ref(false);

export function useAccount() {
  async function accountState() {

    if(await tokenValid()) {
      
      // Et la selon le role on affiche différentes choses
      if(await getRole() == 2){
        showAccount.value = !showAccount.value;
      } else{
        add({title: 'Error', message: 'You do not have permission to access this page.'});
      }
    } else{
      isLogged();
      add({title: 'Error', message: 'You must be logged in to access your account.'});
    }
  }
    return { showAccount, accountState };
}