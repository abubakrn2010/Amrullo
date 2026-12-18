import { useAddUserMutation } from "@/store/rtodo"
import { useNavigate } from "react-router-dom"

import logo from "../Pages//img/Link.png"
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import arr from "../Pages/img/Icon (7).png"
const Register = () => {
     const [addUser] =
    useAddUserMutation()
    let navigate=useNavigate()
let handleSubmit=async(e:any)=>{
    e.preventDefault()
    let newUser={
        name:e.target.name.value,
        email:e.target.email.value,
        password:e.target.pass.value
    }
    try {
        
      const result = await addUser(newUser).unwrap()
      console.log(result);
      navigate("/login",{replace:true})

      
    } catch (error) {
        console.error(error);
        
    }
}
  return (  <div className='bg-[#F8FAFC] pb-[200px]'>
        <div className="flex justify-between p-4 ">
        <img src={logo} alt="" />
<div className="flex items-center gap-1">
            <p className='text-[12px] flex gap-2'>Already have an account?<span onClick={()=>navigate("/login")} className='text-[12px] font-bold text-[#0F172A]'>Sign In</span></p>
</div>
        </div>
        <form action="" className='mt-[80px] flex flex-col gap-4 m-auto w-[448px] h-[547px] bg-white rounded-[16px]  justify-center items-center' onSubmit={handleSubmit}>
            <div className="flex flex-col items-center gap-3 ">
                <h1 className='text-[24px] font-bold'>Create Your Free Portfolio</h1>
                <p className='text-[14px] w-[400px] text-center '>Start tracking peer debts, receivables, and repayment schedules in
minutes.</p>
            </div>    <div className="flex justify-between w-[382px]">
 <label htmlFor="name">Full name*</label>
           
            </div>
            <Input  className='w-[384px] h-[40px] rounded-[4px]' placeholder=' e.g. Johnathan Doe' type="text" name="name" id="" />
           
            <div className="flex justify-between w-[382px]">
 <label htmlFor="email">Email address</label>
           
            </div>
            <Input  className='w-[384px] h-[40px] rounded-[4px]' placeholder=' example@gmail.com' type="text" name="email" id="" />
            <div className="flex justify-between w-[382px]">
            <label htmlFor="pass">Password</label>
            
            </div>
            <Input className='w-[384px] h-[40px] rounded-[4px]' placeholder='00000' type="password" name="pass" id="" />
            <Button className='w-[384px] h-[40px] p-[16px] bg-[#016C2D]'  type="submit">Sign In to DebtFlow</Button>
            <div className=""></div>
                 <p className='text-[12px] flex gap-2'>Already have an account?<span onClick={()=>navigate("/login")} className='text-[12px] font-bold text-[#0F172A]'>Sign In</span></p>
  </form>
    </div>
  )
}

export default Register