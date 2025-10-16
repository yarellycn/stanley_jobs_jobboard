import { ref } from "vue";
import { APIregister } from "@/api/userRegister.js";
import { userAuth } from "@/composables/userAuth.js";
import { useNotifications } from "@/composables/useNotifications.js";
const {formState} = userAuth();
const {add} = useNotifications();

const signupOpen = ref(false);

export function userRegister(){

    async function register(last_name, first_name, email, birthdate, password, passwordConf){
        if (password == passwordConf){
            try {
            if(await APIregister(last_name, first_name, email, birthdate, password)){
                add({title: "Success", message: "Account created successfully!"})
                signupOpen.value = false;
            } else{
                add({title: "Error", message: "Account creation failed."})
            }
            } catch (e) {
            
                add({title: "Error", message: "Account creation failed."})
            }
        }
    }

    function signupState(){
        formState();
        signupOpen.value = !signupOpen.value;
    }

return {register, signupOpen, signupState}
}