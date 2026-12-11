<<<<<<< HEAD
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
=======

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
>>>>>>> 99d425f944da479de494a2395898c6440fdd2e8c
