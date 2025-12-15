import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';


function AddProductList() {
    const[products,setproduct]=useState("");
    
    useEffect(()=>{
    getproduct();
    },[])
    const getproduct=async()=>{
       let result=await fetch("https://backend-dashboard-k1o0.onrender.com/products");
       result=await result.json();
       setproduct(result);
    }
    console.warn(products)

    // Delete Product
    async function deleteproduct(id){
           let result=await fetch(`https://backend-dashboard-k1o0.onrender.com/product/${id}`,{
            method:'delete',

           })
           result=await result.json();
           if (result){
           
             getproduct();
           }
    }

    const Handlesearchp=async(event)=>{
              let key=event.target.value;
              let result=await fetch(`https://backend-dashboard-k1o0.onrender.com/search/${key}`);
              result= await result.json();
              if(result){
                setproduct(result)
              }
              else{
                getproduct()
              }
    }
  return (
   
     <div className='product-list'>
            <h3>Product List</h3>
            <input type='text'className='search-product-box' onChange={Handlesearchp} placeholder='search product'></input>
            <ul>
        
                <li>S.no</li>
                <li>Name</li>
                <li>Price</li>
                <li>Category</li>
                <li>Operation</li>

            </ul>

            {products.length > 0 ? (
                products.map((item, index) => (
                    <ul key={item._id}>
                        <li>{index + 1}</li>
                        <li>{item.name}</li>
                        <li>${item.price}</li>
                        <li>{item.category}</li>
                      <li>
                        <button onClick={()=>{deleteproduct(item._id)}}>Delete</button>
                        <Link to={'/Update/'+item._id}>Update</Link>
                      </li>
                    </ul>
                ))
            ) : (
                <h4>No Products Found</h4>
            )}
        </div>
  )
}

export default AddProductList