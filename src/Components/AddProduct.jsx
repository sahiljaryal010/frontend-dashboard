import React, { useState } from 'react'

function AddProduct() {
    const[name,setname]=useState("");
    const[category,setcategory]=useState("");
    const[price,setprice]=useState("")
    const[company,setcompany]=useState("");
    const[error,seterror]=useState(false)

    async function handleproduct(){
        console.warn(name,price,category,company)
        //  form validation
        if(!name || !price || !category|| !company){
            seterror(true)
            return false;
        }

        const userid=JSON.parse(localStorage.getItem('user'))._id;
        let result= await fetch("https://backend-dashboard-k1o0.onrender.com/add-Product",{
            method:'post',
            body:JSON.stringify({name,category,price,company,userid}),
            headers:{
                "Content-Type":"application/json"
            }
        })

        result=await result.json();
        console.warn(result)
    }
  return (
    <div className='product'>
        <h1>Add Product</h1>
        <input type="text" className="inputbox" placeholder="Enter product name" value={name} onChange={(e) => setname(e.target.value)} />
       {error && !name &&<span className='vaild-input'>Enter vaild name</span>}
        <input type="text" className="inputbox" placeholder="Enter price" value={price} onChange={(e) => setprice(e.target.value)} />
         {error && !price &&<span className='vaild-input'>Enter vaild price</span>}
        <input type="text" className="inputbox" placeholder="Enter category" value={category} onChange={(e) => setcategory(e.target.value)} />
         {error && !category &&<span className='vaild-input'>Enter vaild category</span>}
        <input type="text" className="inputbox" placeholder="Enter company name" value={company} onChange={(e) => setcompany(e.target.value)} />
         {error && !company &&<span className='vaild-input'>Enter vaild name</span>}

        <button type='button' onClick={handleproduct} className='btn'>Add Product</button>
    </div>
  )
}

export default AddProduct