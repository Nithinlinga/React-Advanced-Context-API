import React, { useState } from 'react'
import { productService } from '../service/ProductService'

const AddProducts = () => {
  const [name, setName]=useState("")
  const [price,setPrice]=useState(0)
  const [category,setCategory]=useState("")
  
  const handleChange=(e)=>{
    const {name,value}=e.target;
    if(name==='name'){
      setName(value)
    }
    else if(name==='price'){
      setPrice(value)
    }
    else{
      setCategory(value)
    }
  }
  const handleSubmit=()=>{
    productService.addProduct({name,price,category})

  }
  return (
    <div>
      <div>
      <span>Name</span>
      <input type="text" onChange={(e)=>handleChange(e)} name="name" id="name" />
      </div>
      <div>

      <span>Price</span>
      <input type="text" onChange={(e)=>handleChange(e)} name='price' />
      </div>
      <div>
        <span>category</span>
        <select onChange={(e)=>handleChange(e)} name="category" id="cat">
          <option value="Electronics">Electronics</option>
          <option value="Home">Home</option>
          <option value="Miscellenious">Miscellanious</option>
        </select>
        <button onClick={handleSubmit}>Submit</button>
      </div>
    </div>
  )
}

export default AddProducts