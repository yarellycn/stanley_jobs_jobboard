import {ref} from 'vue';
import { logout } from '../api/loginUser';

const logged = ref(false);

export function cookies(){


  function jsonParse(json){
    return json ? JSON.parse(decodeURIComponent(json)) : null;
  }

  function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
  };

  function test(){
    logged.value = !logged.value;
  }

  // Permet de savoir si l'utilisatur est connecté
  function isLogged(){
    if(getCookie("user")){
      logged.value = true;
    } else{
      logged.value = false;
    }
  }

  // Récupère les informations de l'utilisateur connecté
  function getUserData(item){
    if(logged.value){
      const userCookie = getCookie("user");
      const userInfo = jsonParse(userCookie);
      return item ? userInfo[item] : userInfo
    } else {
      return false;
    }
  }
   return { getUserData, isLogged, logged };
}


