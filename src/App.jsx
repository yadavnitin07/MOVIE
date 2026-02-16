import React from 'react'
import "../src/Css/App.css"
import Home from './Pages/Home'
import { Route, Routes } from 'react-router-dom'
import Favorite from './Pages/Favorite'
import NavBar from './Components/NavBar'

const App = () => {
  return (
    <div>
      <NavBar />
      <main className='main-content' >
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/favorite' element={<Favorite />} />
        </Routes>
      </main>
    </div>
  )
}

export default App