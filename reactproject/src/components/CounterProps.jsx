import React from 'react'
import { useState } from 'react'

const CounterProps=({initial=12})=>{
   
    const [counter,setCounter]=  useState(initial)
    return(
    <>
        <h2 data-testid="count1">{counter}</h2>
    </>
    )
}
 
export default CounterProps