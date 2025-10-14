import {ref} from 'vue';

export function useTest(){

    const logged = ref('');

    function changeLogged(){
        logged.value = !logged.value;
    }

   return { logged, changeLogged };
}


