import { ref } from "vue";
import { APIregister } from "@/api/userRegister.js"
import { userAuth } from "@/composables/userAuth";

const {formState} = userAuth();

const signupOpen = ref(false);

export function userRegister(){
    async function register(last_name, first_name, email, birthdate, password, passwordConf){
        console.log("comp reg")
        if (password == passwordConf){
            try {
            await APIregister(last_name, first_name, email, birthdate, password)
            return true;
            } catch (e) {
            console.log(e)
            }
        }
    }

    function signupState(){
        formState();
        signupOpen.value = !signupOpen.value;
    }

return {register, signupOpen, signupState}
}