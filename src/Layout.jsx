import React from 'react'
import { Link , Outlet } from 'react-router-dom'
const Layout = () => {
  return (
    <>

      <Link  to="Home"> home </Link>
      <Link  to="About"> about </Link>
      <Link  to="Contact"> contact  </Link>
      <Link  to="HelpUS"> help us   </Link>
      <Link  to="Explore">Explore </Link>
      

    
     <Outlet/>


    </>
  )
}

export default Layout
