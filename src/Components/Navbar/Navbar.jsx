import React, { useEffect, useState } from 'react'
import About from './../About/About';
import Portfolio from './../Portfolio/Portfolio';
import Contact from './../Contact/Contact';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {

  // const [scroll, setScroll] = useState(false)
  // useEffect ( ()=> {

  // const handelscroll = ()=> {
  //   if(window.scrollY > 50) {
  //     setScroll(true)
  //   }
  //   else{
  //     setScroll(false)
  //   }

  // }
  
  //   window.addEventListener('scroll' , handelscroll )

  //   return ()=> {
  //     window.removeEventListener('scroll' , handelscroll )

  //   }


  // }, [] )




  return (
   <>
<nav className= "bg-[#2c3e50] top-0 left-0 right-0" > 
  <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
    <Link to={'/'} className="flex items-center space-x-3 rtl:space-x-reverse"> 
      <span className="self-center text-4xl font-semibold whitespace-nowrap text-white uppercase">Start Framework</span>
    </Link> 
    <button data-collapse-toggle="navbar-default" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-default" aria-expanded="false">
      <span className="sr-only">Open main menu</span>
      <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 1h15M1 7h15M1 13h15" />
      </svg>
    </button>
    <div className="hidden w-full md:block md:w-auto" id="navbar-default">
      <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0">
        <li>
          <NavLink to={"\about"} className="block py-2 px-3 text-white rounded-sm" aria-current="page">About</NavLink>
        </li>
        <li>
          <NavLink to={"\portfolio"} className="block py-2 px-3 text-white rounded-sm" aria-current="page">Portfolio</NavLink>
        </li>
        <li>
          <NavLink to={"\contact"} className="block py-2 px-3 text-white rounded-sm" aria-current="page">Contact</NavLink>
        </li>
      </ul>
    </div>
  </div>
</nav> 

   
   
   </>
  )
} 