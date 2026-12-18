import loginreq from '@/api/auth'
import { useNavigate } from 'react-router-dom'
import logo from "../Pages//img/Link.png"
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import arr from "../Pages/img/Icon (7).png"
const Login = () => {
    let navigate=useNavigate()
    let handleSubmit=async(e:any)=> {
        e.preventDefault()
let us={
    email:e.target.email.value,
    password:e.target.pass.value
}
let token=await loginreq(us)
if(token){
navigate("/",{replace:true})
}
    } 
  return ( 
    <div className='bg-[#F8FAFC] pb-[200px]'>
        <div className="flex justify-between p-4 ">
        <img src={logo} alt="" />
<div className="flex items-center gap-1">
    <img src={arr} alt="" />
    <p>Back to Home</p>
    <p>all every this is a test</p>
</div>
        </div>
        <form action="" className='mt-[80px]  flex flex-col gap-4 m-auto w-[448px] h-[507px] bg-white rounded-[16px]  justify-center items-center' onSubmit={handleSubmit}>
            <div className="flex flex-col items-center ">
                <div className="">INSTITUTIONAL LEDGER GATE</div>
                <h1 className='text-[24px] font-bold'>Sign in to your ledger</h1>
                <p className='text-[14px] m-auto '>Access computational liability optimization</p>
            </div>
            <div className="flex justify-between w-[382px]">
 <label htmlFor="email">Email address</label>
           
            </div>
            <Input  className='w-[384px] h-[40px] rounded-[4px]' placeholder=' example@gmail.com' type="text" name="email" id="" />
            <div className="flex justify-between w-[382px]">
            <label htmlFor="pass">Password</label>
            <p>Forgot password?</p>
            </div>
            <Input className='w-[384px] h-[40px] rounded-[4px]' placeholder='00000' type="password" name="pass" id="" />
            <Button className='w-[384px] h-[40px] p-[16px] bg-[#016C2D]'  type="submit">Sign In to DebtFlow</Button>
            <div className=""></div>
            <p className='text-[12px] flex gap-2'>Don't have an account yet? <span onClick={()=>navigate("/register")} className='text-[12px] font-bold text-[#0F172A]'>Create free account</span></p>
        </form>
    </div>
  )
}

export default Login