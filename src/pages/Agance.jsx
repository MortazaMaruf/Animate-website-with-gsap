import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import headingimg1 from '../../public/photos/agaenceheadingimg1.jpg'
import headingimg2 from '../../public/photos/agaenceheadingimg2.jpg'
import headingimg3 from '../../public/photos/agaenceheadingimg3.jpg'
import headingimg4 from '../../public/photos/agaenceheadingimg4.jpg'
import headingimg5 from '../../public/photos/agaenceheadingimg5.jpg'
import headingimg6 from '../../public/photos/agaenceheadingimg6.jpg'
import headingimg7 from '../../public/photos/agaenceheadingimg7.jpg'
import headingimg8 from '../../public/photos/agaenceheadingimg8.jpg'
import headingimg9 from '../../public/photos/agaenceheadingimg9.jpg'

const Agance = () => {
    const ImageArr = [headingimg1, headingimg2, headingimg3, headingimg4, headingimg5, headingimg6, headingimg6, headingimg7, headingimg8, headingimg9]
    gsap.registerPlugin(ScrollTrigger)
    const imageDiv = useRef(null);
    const imageRef = useRef()
    useGSAP(() => {
        gsap.to(imageDiv.current, {
            scrollTrigger: {
                trigger: imageDiv.current,
               
                start: "top 21%",
                end: "top -100%",
                scrub: true,
                pin: true,
                onUpdate: (elem) => {
                    let imageIndex 
                    if( elem.progress < 1 ){
                       imageIndex = Math.floor(elem.progress * ImageArr.length)
                    }else{
                        imageIndex = ImageArr.length - 1;
                    }
                    imageRef.current.src = ImageArr[imageIndex]

                }
            }
        })
    })
    return (
        <div className='font-[lausanne500] '>
            <div className='section1'>
                <div ref={imageDiv} className='absolute top-50 -z-10 left-[30%]  rounded-3xl  w-[15vw] h-[20vw]  overflow-hidden '>
                    <img ref={imageRef} src={headingimg1} className='h-full w-full object-cover' alt="" />

                </div>
                <div className='relative mt-[50vh]'>
                    <h1 className='text-[20vw] leading-[18vw] uppercase text-center'>SEVEN7Y <br />
                        TWO</h1>
                </div>
                <div className='pl-[40%] mt-20'>
                    <p className='text-6xl'><span className='ml-[15vw]'>We’re inquisitive and open-</span>minded, and we make sure creativity crowds out ego from every corner. A brand is a living thing, with values, a personality and a story. If we ignore that, we can achieve short-term success, but not influence that goes the distance. We bring that perspective to every brand story we help tell.</p>
                </div>
            </div>
            <div className="section2 h-screen">

            </div>
        </div>
    )
}

export default Agance
