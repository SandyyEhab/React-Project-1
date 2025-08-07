import React, { useState } from 'react'
import img1 from "..//..//assets/port/poert1.png"
import img2 from "..//..//assets/port/port2.png"
import img3 from "..//..//assets/port/port3.png"

export default function Portfolio() {


  const imgs= [img1 , img2 , img3 , img1 , img2 , img3]
  const [currentImg, setCurrentImg] = useState(false)


  return (
    <>
    <h1 className='text-[#1abc9c] text-4xl text-center uppercase font-bold my-5'>portfolio component</h1> 


    {/* { <div className= "row">
         {imgs.map( (img) => <div className='w-1/3'>
         <div className= "inner">          
           <img src={img} alt=""/>
          </div>
          </div> )}

    </div>}  */}


  <div className="card-group p-4 mx-5">
  <div className="card mx-3">
    <img src={img1} className="card-img-top" alt="..." />
  </div>
  <div className="card mx-3">
    <img src={img2} className="card-img-top" alt="..." />
   
  </div>
  <div className="card mx-3">
    <img src={img3} className="card-img-top" alt="..." />     
  </div>
</div>

  <div className="card-group p-4 mx-5">
  <div className="card mx-3">
    <img src={img1} className="card-img-top" alt="..." />
  </div>
  <div className="card mx-3">
    <img src={img2} className="card-img-top" alt="..." />
   
  </div>
  <div className="card mx-3">
    <img src={img3} className="card-img-top" alt="..." />     
  </div>
</div>

{/* {currentImg ? <div>
  <img src={currentImg} alt=''/> 
</div>: null
} */}
    </>
  )
}

// onclick={()=> setCurrentImg(img) } 