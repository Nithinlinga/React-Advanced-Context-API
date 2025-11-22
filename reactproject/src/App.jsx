import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import About from './components/About'
import Help from './components/Help.jsx'
import ClassDemo from './components/ClassDemo.jsx'
import UseEffectDemo1 from './components/About'
import CounterFunction from './components/Counter.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>This is an official Start of react project</h1>
      <UseEffectDemo1/>
      <CounterFunction/>
    </>
  )
}

export default App
