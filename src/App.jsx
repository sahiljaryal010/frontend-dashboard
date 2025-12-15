import React from 'react'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Signup from './Components/Signup'
import Login from './Components/Login'
import AddProduct from './Components/AddProduct'
import AddProductList from './Components/AddProductList'
import PrivateComponent from './Components/PrivateComponent'
import UpdateProduct from './Components/UpdateProduct'
import { BrowserRouter ,Routes,Route} from 'react-router-dom'


function App() {
  return (
    <div>
      
      <BrowserRouter>
       <Navbar /> 
      <Routes>
        <Route element={<PrivateComponent />} >
        <Route path='/' element={<AddProductList />} />
        <Route path='/Add' element={<AddProduct />} />
        <Route path='/Update/:id' element={<UpdateProduct />} />
        <Route path='/logout' element={<h1>Logout</h1>} />
        <Route path='/profile' element={<h1>Profile</h1>} />
        <Route path='/Login' element={<Login />} />
       
        </Route>
       
        <Route path='/Signup' element={<Signup />}/>
          

     
      </Routes>
      </BrowserRouter>
      <Footer />
    </div>
  )
}

export default App