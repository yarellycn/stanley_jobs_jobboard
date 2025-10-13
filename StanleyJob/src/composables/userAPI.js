import { ref } from "vue";
import UserAPI from "@/api/user.js"

export async function register(user){
    const { password, confirmPassword } = user
    if (password === confirmPassword){
        try {
            const result = await UserAPI.register(user)  // data est un tableau
            return result;
        } catch (e) {
        // return {type:"Error", message: "Error:", e};
            console.log(e)
        }
    }
}

export async function update(id, user){
    try {
        const result = await UserAPI.update(id, user)  // data est un tableau
        return result;
    } catch (e) {
        // return {type:"Error", message: "Error:", e};
        console.log(e)
    }
}

export default { register, update }