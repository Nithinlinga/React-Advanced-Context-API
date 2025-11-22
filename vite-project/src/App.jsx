import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {BrowserRouter, Link, Route, Routes} from 'react-router-dom'
import './App.css'
import CreateForm from './form/CreateForm'

function App() {

  return (
    <>
    <CreateForm/>
    </>
  )
}

export default App
