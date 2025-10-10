import { ref } from "vue";
import { APIregister } from "@/api/userRegister.js"

export function userRegister(){
    async function register(last_name, first_name, email, birthdate, password, passwordConf){
        console.log("comp reg")
        if (password == passwordConf){
            try {
            await APIregister(last_name, first_name, email, birthdate, password)  // data est un tableau
            return true;
            } catch (e) {
            // return {type:"Error", message: "Error:", e};
            console.log(e)
            }
        }
    }
return {register}
}