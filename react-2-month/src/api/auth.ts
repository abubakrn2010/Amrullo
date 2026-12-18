import axios from "axios";

let api="http://localhost:4000/api/auth/login"

async function loginreq(user:any) {
    try {
        let {data}=await axios.post(api,user)
        let token=data.accessToken
        console.log(data);
        console.log(token);
          if(token){

        localStorage.setItem("token",token)
    }
    return token
    } catch (error) {
        console.error(error);
        
    }
}
export default loginreq