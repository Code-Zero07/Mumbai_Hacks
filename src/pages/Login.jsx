import React from "react";
import { useState } from "react";
import Navbar from "../components/Navbar";
// import signIn_Pic from'../src/assets/Signin_Pic.svg'
// import signUp_Pic from'../src/assets/Signup_Pic.svg'
import './Login.css'
// import main_logo from'../src/assets/UDYAM_GUJRAT-removebg-preview.jpg'
// import main_logo from'../src/assets/UDYAM_logo.jpg'
// import { Link } from 'react-router-dom'
// import News from "./assets/components/News";
// import guju from'../src/assets/gujuMap.jpg'

function Login() {
  const [signupData, setSignupData] = useState({ name: "", email: "", password: "" });
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [hasActive, setHasActive] = useState(false);

  const addClass = ()=>{
    setHasActive(true);
  }

  const removeClass = ()=>{
    setHasActive(false);
  }


  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/signup", signupData);
      setMsg(res.data.message);
    } catch (err) {
      setMsg(err.response?.data?.message || "Signup failed");
    }
  };

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:4000/login", loginData);
//       setMsg(Welcome ${res.data.name});
//     } catch (err) {
//       setMsg(err.response?.data?.message || "Login failed");
//     }
//   };

  return (
    <div id="container">
      {/* <Navbar/> */}
      <div className="relative">
      <div className=" w-full h-[200%] top-nav"></div>
      </div>
      <div className='w-full flex justify-between absolute'>
        <div className='h-[6vw]  flex items-center'>

            {/* <img src={main_logo} alt="" className=' h-20 w-25 relative ml-6 mt-2' />
            <h1 className='logo_name text-2xl absolute left-[9rem] mt-4'><Link to="/" >UDYAM GUJRAT</Link></h1> */}
        </div>
        <div className=''>
        <ul className=' flex gap-6 mr-4 mt-[3vw] pr-[2vw] '>
            {/* <FontAwesomeIcon icon="fa-brands fa-facebook" />  */}
            {/* <li className='font-bold group relative cursor-pointer'><Link to="/login">LOGIN</Link>
                <span className='absolute left-0 -bottom-1 h-[0.3vw] w-0 bg-[#018cd1] transition-all duration-300 group-hover:w-full'></span>
            </li> */}
            {/* <li className='font-bold group relative cursor-pointer'>CONTACT
                <span className='absolute left-0 -bottom-1 h-[0.3vw] w-0 bg-[#018cd1] transition-all duration-300 group-hover:w-full'></span>
            </li> */}
        </ul>
        </div>
    </div> 
    {/* <News/> */}
    <div className="flex justify-center items-center mt-[10vw] rounded-lg ">
    {/* <div className="container bg-slate-300 relative rounded-[0.8vw] w-[60%] min-h-[50vh] "> */}
    <div className={`container${hasActive ? ' active' : ''}`}>
      <div className="flex justify-center flex-col form-container sign-in absolute top-0 h-[100%] bg-slate-50 left-0 w-[50%] ">
            <h2 className="font-bold text-3xl flex justify-center text-black">CREATE ACCOUNT</h2>
            <form onSubmit={handleSignup} className=" flex justify-center flex-col gap-y-[0.3vw] px-[2vw]">
                <input type="text" placeholder="Name" value={signupData.name} onChange={e => setSignupData({ ...signupData, name: e.target.value })} required />
                <input type="email" placeholder="Email" value={signupData.email} onChange={e => setSignupData({ ...signupData, email: e.target.value })} required />
                <input type="password" placeholder="Password" value={signupData.password} onChange={e => setSignupData({ ...signupData, password: e.target.value })} required />
                <button type="submit" className="mx-32 py-3 bg-[#1E88E5] flex items-center justify-center rounded-[0.8vw] text-white uppercase cursor-pointer hover:bg-[#429ff1]">Sign up</button>
            </form>
      </div>
        <div className="flex justify-center flex-col form-container sign-up absolute top-0 h-[100%] bg-slate-50 left-0 w-[50%] opacity-0">
            <h2 className="font-bold text-3xl flex justify-center text-black">LOGIN</h2>
            {/* <form onSubmit={handleLogin}> */}
            <form className=" flex justify-center flex-col gap-y-[0.3vw] px-[2vw]" >
                <input type="email" placeholder="Email" value={loginData.email} onChange={e => setLoginData({ ...loginData, email: e.target.value })} required />
                <input type="password" placeholder="Password" value={loginData.password} onChange={e => setLoginData({ ...loginData, password: e.target.value })} required />
                <button type="submit" className="mx-32 py-3 bg-[#1E88E5] flex items-center justify-center rounded-[0.8vw] text-white uppercase cursor-pointer hover:bg-[#429ff1]">Login</button>
            </form>
        </div>
        <div className="toggle-container absolute top-0 left-[50%] w-[50%] h-[100%] overflow-hidden">
            <div className="toggle">
                <div className="toggle-panel toggle-left text-lg">
                    <h1 className="text-white top-10 text-3xl absolute">Welcome Back!</h1>
                    <p className="text-white top-20 text-xl absolute">Lets get back to where you Left</p>
                    <button onClick={()=>addClass()} className="mt-10 w-[10vw] py-3 border-[0.2vw] border-white flex items-center justify-center rounded-[0.8vw] text-white uppercase cursor-pointer absolute">Sign in</button>
                    {/* <img src={signUp_Pic} alt="" className="h-[12vw] mr-[12vw] mt-14"/> */}
                </div>
            </div>
            <div id="t1" className="toggle relative top-[-100%]">
                <div className="toggle-panel toggle-right text-lg">
                    <h1 className="text-white top-10 text-3xl absolute">Welcome Back2!</h1>
                    <p className="text-white top-20 text-xl absolute">Lets get back to where you right</p>
                    <button onClick={()=>removeClass()} className="mt-10 w-[10vw] py-3 border-[0.2vw] border-white flex items-center justify-center rounded-[0.8vw] text-white uppercase cursor-pointer absolute">Sign Up</button>
                    {/* <img src={signIn_Pic} alt="" className="h-[15vw] mr-[12vw] mt-16"/> */}
                </div>
            </div>
        </div>

      {msg && <p>{msg}</p>}
    </div>
    </div>
    </div>
  );
}

export default Login;