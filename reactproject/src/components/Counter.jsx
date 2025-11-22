import React from "react";
import { useState } from "react"

const CounterFunction=()=>{
 
    const [count,setCount] = useState(0)
 
    return(
        <>
         <h1>Welcome to react app</h1>
         <h2 data-testid="count">{count}</h2>
        </> 
    )
 
}
export default CounterFunction