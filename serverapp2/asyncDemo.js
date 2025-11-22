// const fetchData=async()=>{
//     try {
        
//         const response=await fetch("http://localhost:3001/dishes")
//         if(!response.ok){
//             console.log("eror")
//         }
//         const data=await response.json();
//         console.log(data)
//     } catch (error) {
//         console.log(error)
//     }

// }
// fetch()

fetchData = async ()=>{
   try {
   const response =  await fetch('http://localhost:3001/dishes');
   if(!response.ok)
      throw new Error('Error occurs');
 
    const data = await response.json();
    console.log('Success ',data);
  }
  catch(error){
    console.log('Failure ',error);
  }
}
 
fetchData();