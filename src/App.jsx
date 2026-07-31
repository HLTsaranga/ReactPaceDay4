import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import DashboardCards from './Components/DashboardCards'
import UserList from './Components/UserList'
import ProductList from './Components/ProductList'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DashboardCards/>}></Route>
          <Route path="/userList" element={<UserList/>}></Route>
          <Route path="/productList" element={<ProductList/>}></Route>
          
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
