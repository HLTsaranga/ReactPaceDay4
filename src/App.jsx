import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import DashboardCards from './Components/DashboardCards'
import UserList from './Components/UserList'
import ContactList from './Components/ContactList'
import ContactForm from './Components/ContactForm'
import {Provider} from "react-redux"
import store from './Redux/Store'
import ProductList from './Components/ProductList'
import UserDetails from './Components/UserDetails'
import EditContact from './Components/EditContact'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Provider store={store}>
          <BrowserRouter >
              <Routes>
                <Route path="/" element={<DashboardCards/>}></Route>
                <Route path="/userList" element={<UserList/>}></Route>
                <Route path="/productList" element={<ProductList/>}></Route>          
                <Route path="/contactForm" element={<ContactForm/>}></Route>
                <Route path="/contactList" element={<ContactList/>}></Route>
                <Route path="/user-post/:userid" element={<UserDetails/>}></Route>
                <Route path="/EditContact/:id" element={<EditContact/>}></Route>

                        
              </Routes>
      </BrowserRouter>
     </Provider>
        
      
      
     
        
    </>
  )
}

export default App
