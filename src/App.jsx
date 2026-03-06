import React from 'react'
import "../src/Css/App.css"
import Home from './Pages/Home'
import { Route, Routes } from 'react-router-dom'
import Favorite from './Pages/Favorite'
import NavBar from './Components/NavBar'
import { MovieProvider } from './Context/MovieContext'

const App = () => {
  return (
    <MovieProvider>
      <NavBar />
      <main className='main-content' >
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/favorite' element={<Favorite />} />
        </Routes>
      </main>
    </MovieProvider>
  )
}

export default App