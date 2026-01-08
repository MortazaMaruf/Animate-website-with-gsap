import React, { useRef }  from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useLocation } from 'react-router'


const Stair = (props) => {
      const currentPath =   useLocation().pathname;
    const useStairParent = useRef(null);
    const pageRef = useRef(null)
  useGSAP(()=>{
    const tl = gsap.timeline();
     tl.to(useStairParent.current,{
      display:"block"
    })
    tl.from(".stair",{
      height:0,
      stagger:{
        amount:-.25
      }
    })
    tl.to(".stair",{
      y:"100%",
      stagger:{
        amount:-.25
      }
    })
    tl.to(useStairParent.current,{
      display:"none"
    })
    tl.to(".stair",{
     y:"0%",
    })
    gsap.from(pageRef.current,{
        opacity:0,
        delay:1.2
    })
  },[currentPath])
  return (
    <div >
       <div ref={useStairParent} className='h-screen w-full  fixed z-10 top-0'>
        <div className='h-full w-full flex'>
          <div className='stair h-full w-1/5 bg-black'></div>
          <div className='stair h-full w-1/5 bg-black'></div>
          <div className='stair h-full w-1/5 bg-black'></div>
          <div className='stair h-full w-1/5 bg-black'></div>
          <div className='stair h-full w-1/5 bg-black'></div>

        </div>

      </div>
      <div ref={pageRef}>
           { props.children}
      </div>
    </div>
  )
}

export default Stair
