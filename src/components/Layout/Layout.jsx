import React from 'react'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer/Footer'
// import Home from '../Home/Home'

const Layout = () => {
  return (
    <div>
         <Navbar/>
         <Outlet/>
         <Footer/>
    </div>
  )
}

export default Layout