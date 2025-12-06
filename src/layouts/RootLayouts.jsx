import React from 'react'
import Navbar from '../pages/Navbar/Navbar'
import { Outlet } from 'react-router'
import Footer from '../pages/Footer/Footer'


const RootLayouts = () => {
  return (
    <div className='w-11/12 mx-auto'>
        <Navbar></Navbar>
        <Outlet></Outlet>
        <Footer></Footer>
    </div>
  )
}

export default RootLayouts