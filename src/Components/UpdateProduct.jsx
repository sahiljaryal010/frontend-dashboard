import React, { useState } from 'react'
import { useEffect } from 'react';
import { useParams,useNavigate } from 'react-router-dom';
function UpdateProduct() {
    const[name,setname]=useState("");
    const[category,setcategory]=useState("");
    const[price,setprice]=useState("")
    const[company,setcompany]=useState("");
    const[error,seterror]=useState(false)
    const params=useParams();
    const navigate=useNavigate();


    useEffect(()=>{
        getProductDetail();
    },[]);

    // Prefill Update Form
    const getProductDetail=async ()=>{
        console.warn(params)
        let result=await fetch(`https://backend-dashboard-khcz.onrender.com/product/${params.id}`)
        result=await result.json();
        setname(result.name)
        setprice(result.price)
        setcategory(result.category)
        setcompany(result.company)
    }


    // Update Product Api
    async function handleUpdate(){
        console.warn(name,price,category,company)
let result =await fetch(`https://backend-dashboard-khcz.onrender.com/${params.id}`,{
    method:'put',
    body:JSON.stringify({name,price,category,company}),
    headers:{
        'content-type':"application/json"
    }

});
result =await result.json();
navigate('/')

        //  form validation
        // if(!name || !price || !category|| !company){
        //     seterror(true)
        //     return false;
        // }

        // const userid=JSON.parse(localStorage.getItem('user'))._id;
        // let result= await fetch("http://localhost:5000/add-Product",{
        //     method:'post',
        //     body:JSON.stringify({name,category,price,company,userid}),
        //     headers:{
        //         "Content-Type":"application/json"
        //     }
        // })

        // result=await result.json();
        // console.warn(result)
    }
  return (
    <div className='product'>
        <h1>Update Product</h1>
        <input type="text" className="inputbox" placeholder="Enter product name" value={name} onChange={(e) => setname(e.target.value)} />
       {/* {error && !name &&<span className='vaild-input'>Enter vaild name</span>} */}
        <input type="text" className="inputbox" placeholder="Enter price" value={price} onChange={(e) => setprice(e.target.value)} />
         {/* {error && !price &&<span className='vaild-input'>Enter vaild price</span>} */}
        <input type="text" className="inputbox" placeholder="Enter category" value={category} onChange={(e) => setcategory(e.target.value)} />
         {/* {error && !category &&<span className='vaild-input'>Enter vaild category</span>} */}
        <input type="text" className="inputbox" placeholder="Enter company name" value={company} onChange={(e) => setcompany(e.target.value)} />
         {/* {error && !company &&<span className='vaild-input'>Enter vaild name</span>} */}

        <button type='button' onClick={handleUpdate} className='btn'>Update Product</button>
    </div>
  )
}

export default UpdateProduct;