import React from 'react'
import Navbar from '../NavBar/NavBar'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'
import Contact from '../Contact/Contact'

export default function Layout() {
  return (
    <>

    <Navbar/>


<Outlet>
    
</Outlet>



    <Footer/>
  
    </>
  )
}
