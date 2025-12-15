import { Link, useNavigate } from "react-router-dom";


const Navbar = () => {

    const auth = localStorage.getItem('user')
    const navigate = useNavigate();
    const logout = () => {
        localStorage.clear();
        navigate('/Signup')
    }

    return (
        <div>
           <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsRxioTETg-ojbJkwiwio6EvLAySOuVjS7Vg&s" alt="logo" className="logo"></img>
            {auth ? <ul className="nav-ul">
                <li><Link to='/'>Products</Link></li>
                <li><Link to='/Add'>Add Products</Link></li>
                <li><Link to='/Update'>Update Products</Link></li>
                <li><Link to='/Profile'>Profile</Link></li>
                <li><Link onClick={logout} to='/Signup'>Logout({JSON.parse(auth).name})</Link> </li>
            </ul>

                :
                <ul className="nav-ul nav-right" >
                    <li><Link to='/Signup'>Signup</Link></li>
                    <li><Link to="/Login">Login</Link> </li>
                </ul>
            }


        </div>
    )
}
export default Navbar;