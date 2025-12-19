import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Login() {
    const [password, setpassword] = useState("")
      const [email, setemail] = useState("")

      const navigate=useNavigate();

      useEffect(()=>{
          const auth =localStorage.getItem('user')
          if(auth){
            navigate('/')
          }
        })

     async  function handlelogin(){
        console.warn("done");
        let result =await fetch('https://backend-dashboard-khcz.onrender.com/Login',{
            method :'post',
            body:JSON.stringify({email,password}),
            headers:{
              'content-type':'application/json'
            }

        });
        result =await result.JSON();
        localStorage.setItem('user',JSON.stringify(result))
        navigate('/')

      }
    return (
        <div className='login-set'>
            <h1>Login</h1>
            <input type="email" className="login-inputbox" placeholder="Enter email" value={email} onChange={(e) => setemail(e.target.value)} />
            <input type="password" className="login-inputbox" placeholder="Enter password" value={password} onChange={(e) => setpassword(e.target.value)} />
            <button type="button" onClick={handlelogin} className="login-btn">login</button>

        </div>
    )
}

export default Login