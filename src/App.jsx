import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Testimony from './TestimonyCard'

function App() {

  return (
    <div className='parent'>
      <h1>Edupoly Reviews</h1>
      
      <Testimony></Testimony>
    </div>
  )
}

export default App
