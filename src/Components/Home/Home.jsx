import React from 'react'
import Navbar from '../NavBar/NavBar'
import img from "../../assets/home/avataaars.svg"

export default function Home() {
  return (
    <>
    <div className='bg-[#1abc9c] flex justify-center items-center flex-col' > 
      <div> 
    <img src={img} alt=''className='w-70 my-5'/>
      </div>
<h1 className='text-4xl uppercase text-white font-bold my-3'>start Framework</h1> 

<i className="fa-solid fa-star text-white text-3xl"></i>
<div className='test'></div>
<div className='text-white py-10'>Graphic Artist - Web Designer - Illustrator</div>
    </div>
    
    </>
  ) 
}
