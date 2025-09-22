/* eslint-disable react/no-children-prop */
/* eslint-disable no-unused-vars */
import { useState } from 'react'
import { Link ,Routes,Route, createBrowserRouter , RouterProvider, BrowserRouter} from 'react-router-dom'
import Details from './components/Details'
import Country from './components/Country'
import './App.css'
import data from './data.json'

function App() {

  return (
    <div className='app-container'>
      <BrowserRouter>
      <div className='header'>
            <h3>Where in the world?</h3>
    </div>
      <Routes>
        <Route path="/" element={<Details/>}/>
        {data.map((_, idx) => (
            <Route key={idx} path={`/${idx}`} element={<Country />} />
          ))}
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
