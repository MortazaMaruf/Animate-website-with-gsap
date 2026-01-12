import React, { useContext, useRef } from 'react'
import navimg from '../../../public/photos/navbarimg4.jpg'
import navimg1 from '../../../public/photos/navbarimg5.png'
import navimg2 from '../../../public/photos/navbarimg2.jpg'
import navimg3 from '../../../public/photos/navbarimg3.jpg'
import navimg4 from '../../../public/photos/navbarimg1.jpg'
import navimg5 from '../../../public/photos/navbarimg.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { NavContex } from '../context/NavContext'
const FullNavbar = () => {


      const [navOpen,setNavOpen] = useContext(NavContex)
      

      const fullNavLinkRef = useRef(null)
      const fullNavRef = useRef(null);
  useGSAP(()=>{
    const tl = gsap.timeline();
   
    tl.from(".stairing",{
      height:0,
      duration:.5,
      
      stagger:{
        amount:-.25
      }
    })
    tl.from(fullNavLinkRef.current,{
      opacity:0,
      rotateX:90,
      stagger:{
        amount:.25
      }
    })
    tl.from(".navLink",{
      opacity:1,
    })
    tl.from(".navLinks",{
      opacity:1
    })
    
    
   
  })
//   useGSAP(()=>{
//     if(navOpen){
//       gsap.to(fullNavRef.current,{
//         display:"block"
//       })
//     }else{
//         gsap.to(fullNavRef.current,{
//          display:'none'
//         })
//       }
      

//  },[navOpen])
useGSAP(() => {
  gsap.to(fullNavRef.current, {
    autoAlpha: navOpen ? 1 : 0,
    pointerEvents: navOpen ? "auto" : "none"
  })
}, [navOpen])
  return (
    <div ref={fullNavRef} className='bg-black z-50 text-white overflow-hidden w-full h-screen fixed left-0 top-0  '>
      <div className='h-screen w-full fixed'>
        <div className='h-full w-full flex'>
          <div className='stairing h-full w-1/5 bg-black'></div>
          <div className='stairing h-full w-1/5 bg-black'></div>
          <div className='stairing h-full w-1/5 bg-black'></div>
          <div className='stairing h-full w-1/5 bg-black'></div>
          <div className='stairing h-full w-1/5 bg-black'></div>

        </div>
      </div>

      <div ref={fullNavLinkRef} className='relative'>
        <div className='navLinks'>
        <div className='flex items-start justify-between w-full p-4'>
        <div className=' w-30 p-3 cursor-pointer'>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44">
                        <path fill='white' fillRule="evenodd" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
                    </svg>
                </div >
                <div className='h-22 w-22 cursor-pointer relative' onClick={()=>{setNavOpen(false)}}>
                  <div className='h-30 absolute w-[2px] -rotate-45 origin-top bg-[#D3FD50]'></div>
                  <div className='h-30 absolute w-[2px] right-0 rotate-45 origin-top bg-[#D3FD50]'></div>
                  
                </div>

      </div>
        <div className='navLink py-22'>
            <div className='link origin-top relative h-40 w-full   cursor-pointer'>
                <h1 className='  font-[lausanne500] h-full w-full relative text-[10vw] border-y leading-[0.95] border-white text-center  uppercase'>projects</h1>
                <div className='moveLink flex absolute  h-full top-0 bg-[#D3FD50] text-black'>
                   <div className=' moveX w-full h-full flex items-center justify-center  text-center  leading-[0.95] pt-10 '>
                     <h2 className='whitespace-nowrap uppercase text-[8vw] font-[lausanne500] text-center leading-[0.95] '>see evreything</h2>
                    <img className='w-96 shrink-0 mb-5 h-30 rounded-full ' src={navimg} alt="" />
                    <h2 className='whitespace-nowrap uppercase text-[8vw] font-[lausanne500] text-center leading-[0.95] '>see evreything</h2>
                    <img className='w-96 h-30 mb-5 shrink-0 rounded-full ' src={navimg1} alt="" />
                   </div>
                   <div className=' moveX w-full h-full flex items-center justify-center text-center  leading-[0.95] pt-10 '>
                     <h2 className='whitespace-nowrap uppercase text-[8vw] font-[lausanne500] text-center leading-[0.95] '>see evreything</h2>
                    <img className='w-96 shrink-0 h-30 mb-5 rounded-full' src={navimg} alt="" />
                    <h2 className='whitespace-nowrap uppercase text-[8vw] font-[lausanne500] text-center leading-[0.95] '>see evreything</h2>
                    <img className='w-96 h-30 shrink-0 mb-5  rounded-full' src={navimg1} alt="" />
                   </div>
                </div>
            </div>
            <div className='link origin-top relative h-40 w-full  overflow-hidden cursor-pointer'>
                <h1 className='  font-[lausanne500] h-full w-full relative text-[10vw] border-y leading-[0.95] border-white text-center  uppercase'>agance</h1>
                <div className='moveLink flex absolute  h-full top-0 bg-[#D3FD50] text-black'>
                   <div className=' moveX w-full h-full flex items-center justify-center  text-center  leading-[0.95] pt-10 '>
                     <h2 className='whitespace-nowrap uppercase text-[8vw] font-[lausanne500] text-center leading-[0.95] '>know us</h2>
                    <img className='w-96 shrink-0 mb-5 h-30 rounded-full ' src={navimg2} alt="" />
                    <h2 className='whitespace-nowrap uppercase text-[8vw] font-[lausanne500] text-center leading-[0.95] '>know us</h2>
                    <img className='w-96 h-30 mb-5 shrink-0 rounded-full ' src={navimg3} alt="" />
                   </div>
                   <div className=' moveX w-full h-full flex items-center justify-center text-center  leading-[0.95] pt-10 '>
                     <h2 className='whitespace-nowrap uppercase text-[8vw] font-[lausanne500] text-center leading-[0.95] '>know us</h2>
                    <img className='w-96 shrink-0 h-30 mb-5 rounded-full' src={navimg2} alt="" />
                    <h2 className='whitespace-nowrap uppercase text-[8vw] font-[lausanne500] text-center leading-[0.95] '>know us</h2>
                    <img className='w-96 h-30 shrink-0 mb-5  rounded-full' src={navimg3} alt="" />
                   </div>
                </div>
            </div>
            <div className='link origin-top relative h-40 w-full  overflow-hidden cursor-pointer'>
                <h1 className='  font-[lausanne500] h-full w-full relative text-[10vw] border-y leading-[0.95] border-white text-center  uppercase'>contact</h1>
                <div className='moveLink flex absolute  h-full top-0 bg-[#D3FD50] text-black'>
                   <div className=' moveX w-full h-full flex items-center justify-center  text-center  leading-[0.95] pt-10 '>
                     <h2 className='whitespace-nowrap uppercase text-[8vw] font-[lausanne500] text-center leading-[0.95] '>send us a fax</h2>
                    <img className='w-96 shrink-0 mb-5 h-30 rounded-full ' src={navimg} alt="" />
                    <h2 className='whitespace-nowrap uppercase text-[8vw] font-[lausanne500] text-center leading-[0.95] '>send us a fax</h2>
                    <img className='w-96 h-30 mb-5 shrink-0 rounded-full ' src={navimg1} alt="" />
                   </div>
                   <div className=' moveX w-full h-full flex items-center justify-center text-center  leading-[0.95] pt-10 '>
                     <h2 className='whitespace-nowrap uppercase text-[8vw] font-[lausanne500] text-center leading-[0.95] '>send us a fax</h2>
                    <img className='w-96 shrink-0 h-30 mb-5 rounded-full' src={navimg} alt="" />
                    <h2 className='whitespace-nowrap uppercase text-[8vw] font-[lausanne500] text-center leading-[0.95] '>send us a fax</h2>
                    <img className='w-96 h-30 shrink-0 mb-5  rounded-full' src={navimg1} alt="" />
                   </div>
                </div>
            </div>
            <div className='link origin-top relative h-40 w-full  overflow-hidden cursor-pointer'>
                <h1 className='  font-[lausanne500] h-full w-full relative text-[10vw] border-y leading-[0.95] border-white text-center  uppercase'>blog</h1>
                <div className='moveLink flex absolute  h-full top-0 bg-[#D3FD50] text-black'>
                   <div className=' moveX w-full h-full flex items-center justify-center  text-center  leading-[0.95] pt-10 '>
                     <h2 className='whitespace-nowrap uppercase text-[8vw] font-[lausanne500] text-center leading-[0.95] '>read articles</h2>
                    <img className='w-96 shrink-0 mb-5 h-30 rounded-full ' src={navimg4} alt="" />
                    <h2 className='whitespace-nowrap uppercase text-[8vw] font-[lausanne500] text-center leading-[0.95] '>read articles</h2>
                    <img className='w-96 h-30 mb-5 shrink-0 rounded-full ' src={navimg5} alt="" />
                   </div>
                   <div className=' moveX w-full h-full flex items-center justify-center text-center  leading-[0.95] pt-10 '>
                     <h2 className='whitespace-nowrap uppercase text-[8vw] font-[lausanne500] text-center leading-[0.95] '>read articles</h2>
                    <img className='w-96 shrink-0 h-30 mb-5 rounded-full' src={navimg4} alt="" />
                    <h2 className='whitespace-nowrap uppercase text-[8vw] font-[lausanne500] text-center leading-[0.95] '>read articles</h2>
                    <img className='w-96 h-30 shrink-0 mb-5  rounded-full' src={navimg5} alt="" />
                   </div>
                </div>
            </div>
        </div>
        

        </div>
      </div>
      
    </div>
  )
}

export default FullNavbar
