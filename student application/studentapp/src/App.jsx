import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Add from './Components/Add'
import View from './Components/View'
import NavBar from './Components/NavBar'
import { Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <NavBar/>
          <Routes>
            <Route path='/add' element={<Add />} />
             <Route path='/' element={<View />} />
          </Routes>
      </div>
      
    
    </>
  )
}

export default App
