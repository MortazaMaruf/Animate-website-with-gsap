import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
    return (
        <div className='font-[lausanne300]'>
            <div className='text-[9vw] uppercase leading-[9vw] flex items-center justify-center'>The spark for</div>
            <div className='text-[9vw] uppercase leading-[9vw] flex items-center justify-center '> all <div className=' h-[8vw] w-[18vw] mx-2  overflow-hidden rounded-full '><Video/></div>things </div>
            <div className='text-[9vw] uppercase leading-[9vw] flex items-center justify-center'>creative</div>
        </div>
    )
}

export default HomeHeroText
