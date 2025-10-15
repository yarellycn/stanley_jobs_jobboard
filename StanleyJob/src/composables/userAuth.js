import { ref } from 'vue';
import {login, logout } from '@/api/loginUser.js'
import { useNotifications } from '@/composables/useNotifications.js'
import { cookies } from '@/composables/cookies.js';
import { getRole, tokenValid } from '@/api/authService.js';


const {isLogged, logged} = cookies();
const { add } = useNotifications();


const formOpen = ref(false);

export function userAuth() {

  function formState(){
    formOpen.value = !formOpen.value;
  }

  async function auth(email, password) {
    if(email === "" || password === ""){
      add({title:"Error", message: "Please fill all fields."});
      return false;
    }

    try {
      const data = await login(email, password)
      add(data);
      isLogged();
      if(data.title === "Connected"){
        return true;
      } else{
        return false;
      }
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

  async function userGetRole(){
    try {
      const data = await getRole()
      console.log(data);
      // add(data);
      // isLogged();
    } catch (e) {
      // add({title:"Error", message: "Error:", e});
    }    
  }

  return { auth, userLogout, formState, formOpen, userGetRole, tokenValid  }
}
