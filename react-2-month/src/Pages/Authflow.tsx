import { useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"

const Authflow = ({children}) => {
    let navigate=useNavigate()
    let location=useLocation()
    let token=localStorage.getItem("token")
    useEffect(()=>{
        if(token && window.location.pathname=="/login"){
            
        navigate("/",{replace:true})
        }
        else if(!token && window.location.pathname!="/login"){
            
        navigate("login",{replace:true})
        }
    },[location.pathname,navigate])
  return (
    <div>
        {children}
    </div>
  )
}

export default Authflow