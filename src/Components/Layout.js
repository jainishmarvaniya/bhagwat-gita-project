import React from 'react'
import Footer from './Footer'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'
function Layout() {
  return (
    <>
       <div className='row'>
           <div className='col-md-12'>
               <Navbar/>
           </div>
       </div>

       <div className='row'>
          <div className='col-md-12'>
               <Outlet/>
           </div>
        </div>

        <div className='row'>
          <div className='col-md-12'>
               <Footer/>
           </div>
        </div>
    </>
  )
}

export default Layout
