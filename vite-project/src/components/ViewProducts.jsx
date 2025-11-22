import { useEffect, useState } from "react"
import { productService } from "../service/ProductService"
 
const ViewProducts=()=>{
  const [products, setProducts] = useState([])
 
  const fetchProducts=()=>{
      productService.getProducts()
      .then( response=> setProducts(response.data))
      .catch(error=>console.log(error))
  }
 const deleteProduct=(id)=>{
    productService.deleteProduct(id)
    .then(response=>{
        fetchProducts()
    })
    .catch(error=>console.log(error))
    
  }
  const productList = products.map(product=>{
     return <tr key={product.id}>
        <td>{product.name}</td>
        <td>{product.category}</td>
        <td>{product.price}</td>
        <td><button onClick={()=>deleteProduct(product.id)}>Delete</button></td>
     </tr>
 
  })
 
  useEffect(()=>{ fetchProducts(); }, [])
 
    return(
        <>
        <h1>Product List</h1>
        <table>{productList}</table>
        </>
    )
}
 
export default ViewProducts