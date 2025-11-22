import { createContext, useState } from 'react'
import './App.css'
import ComponentA from './components/ComponentA'
import Form from './components/Form'

export const AppContext=createContext(null)
function App() {
  const [name,setName]=useState("nithin")
  const [address,setAddress]=useState("Telangana")

  const contextValue={name,setName,setAddress,address};
  const [count, setCount] = useState(0)
  
  
  return (
    <AppContext.Provider value={contextValue}>
      <div>
        <Form/>
      </div>
    </AppContext.Provider>
  )
}

export default App
