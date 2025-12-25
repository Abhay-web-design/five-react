import React from 'react'
import {Routes,Route} from 'react-router-dom'
import 'remixicon/fonts/remixicon.css'
import Admin from './pages/Admin'
import Createtask from './pages/Createtask'
import Login from './pages/Login'
const App = () => {
  return (
    <div>
    <Routes>
      <Route path='/' element={<Admin />} />
      <Route path='/login' element={<Login />} />
      <Route path='/form' element={<Createtask />} />
    </Routes>
     </div>
  )
}

export default App