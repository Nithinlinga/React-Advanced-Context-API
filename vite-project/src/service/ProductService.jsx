import axios from 'axios'
const url='http://localhost:3000/products'
class ProductService{
    getProducts(){
        return axios.get(url)
    }
    getProductById(id){
        return axios.get(`${url}/${id}`)
    }
    addProduct(data){
        return axios.post(`${url}`,data)
    }
    deleteProduct(id){
        return axios.delete(`${url}/${id}`)
    }
}
export const productService=new ProductService();
