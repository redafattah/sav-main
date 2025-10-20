import { LoginForm } from "./components/LoginForm";


export default function Page() {
  return (
    <div className=" grid  grid-cols-2 ">
        <div className="bg-white h-screen  flex flex-col items-center  justify-center">
      

          <LoginForm />


          
        
      
      </div>
      <div className="bg-accent h-screen  flex items-center justify-center  rounded-r ">
        <img src="/login2.png" alt="" className="h-[700px]" />

      </div>
    
    </div>
  )
}
