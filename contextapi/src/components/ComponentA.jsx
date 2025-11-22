import React, { useContext } from 'react'
import { AppContext } from '../App'

const ComponentA = () => {
    const {name,address}=useContext(AppContext);
  return (
    <div>{name}</div>
  )
}

export default ComponentA