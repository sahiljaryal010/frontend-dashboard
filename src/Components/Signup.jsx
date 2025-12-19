import { useEffect } from "react"
import { useState } from "react"
import { useNavigate } from 'react-router-dom'

const Signup = () => {
  const [name, setname] = useState("")
  const [password, setpassword] = useState("")
  const [email, setemail] = useState("")
  const navigate = useNavigate();
  
  useEffect(()=>{
    const auth =localStorage.getItem('user')
    if(auth){
      navigate('/')
    }
  })

  async function controldata() {
    console.warn(name, email, password)
    let result = await fetch('https://backend-dashboard-khcz.onrender.com/register', {
      method: 'post',
      body: JSON.stringify({ name, email, password }),
      headers: {
        'content-Type': 'application/json'
      }
    });
    result = await result.json()
    console.warn(result);
    localStorage.setItem('user', JSON.stringify(result))
    navigate('/')
 
  }
  return (
    <div className="register">
      <h1>Register</h1>
      <input type="text" className="inputbox" placeholder="Enter name" value={name} onChange={(e) => setname(e.target.value)} />
      <input type="email" className="inputbox" placeholder="Enter email" value={email} onChange={(e) => setemail(e.target.value)} />
      <input type="password" className="inputbox" placeholder="Enter password" value={password} onChange={(e) => setpassword(e.target.value)} />
      <button type="button" onClick={controldata} className="btn">signup</button>

    </div>
  )
}
export default Signup;