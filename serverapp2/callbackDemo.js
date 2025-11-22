
const fetchData=(callback)=>{
    fetch('http://localhost:3001/dishes')
    .then(response=>{
        if(!response.ok)
            callback(new Error('Data fetch issue'),null)
        else
           return response.json()
    })
    .then(response=>callback(null,response))
    .catch(error=>callback(error,null))
}
 
const callback=(error,result)=>{
    if(error)
         console.log('Failure: ',error)
    else if(result)
         console.log('Success: ', result)
}
 
fetchData(callback);


// const fetchApi=()=>{
//     fetch("hjtitm").then(
//         response=>{
//             if(!response.ok) return callBackAPI(new Error("Failed"),null)
//                 else return response.json();
//         }
//     ).then(response=>callBackAPI(null, response)).catch(error=>callBackAPI(error,null))

// }

// const callBackAPI=(err,res)=>{
//     if(err) console.log(err);
//     else if(res) console.log(res)
// }