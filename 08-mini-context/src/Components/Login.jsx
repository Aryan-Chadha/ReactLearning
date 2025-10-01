import React, { useContext, useState } from 'react'
import userContext from '../Context/UserContext';

function Login() {
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");

    const {setUser} = useContext(userContext);
    const handleSubmit = (e) => {
        e.preventDefault();
        setUser({username,password});
    }
  return (
    <div className='text-white flex flex-col justify-center gap-3 mb-44'>
      <h2>Login</h2>
      <input type="text" className='bg-amber-200 text-black w-[25%]' value={username} onChange={(e) => setUsername(e.target.value)} placeholder='username'/>
      <input type="text" className='bg-amber-200 text-black w-[25%]'  value={password} onChange={(e) => setPassword(e.target.value)}  placeholder='password'/>
      <button onClick={handleSubmit} className='bg-blue-500 w-[25%]'>Submit</button>
    </div>
  )
}

export default Login
