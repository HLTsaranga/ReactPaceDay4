
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import DashboardCards from './Components/DashboardCards'
import UserList from './Components/UserList'
import ProductList from './Components/ProductList'
import ContactForm from './Components/ContactForm'
import ContactsList from './Components/ContactsList'


function App() {
  

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DashboardCards/>}></Route>
          <Route path="/userList" element={<UserList/>}></Route>
          <Route path="/productList" element={<ProductList/>}></Route>          
          <Route path="/contactForm" element={<ContactForm/>}></Route>
          <Route path="/contactsList" element={<ContactsList/>}></Route>                   
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
