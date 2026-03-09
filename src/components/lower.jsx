import React from 'react'

import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";
import image4 from "../assets/image4.png";
import image5 from "../assets/image5.png";

const Lowermain = () => {
    return (
        <div>
            <div className='w-full h-auto md:h-3/10 flex justify-start items-center flex-col px-4 md:px-0 py-8 md:py-0'>
                <p className='text-base md:text-xl text-center text-[#111111] font-normal leading-6 my-3 capitalize'>
                    used by creators and terms at leading design tools
                </p>
                <div className='flex flex-wrap justify-center gap-4 md:gap-5'>
                    <img className='h-7 md:h-10' src={image1} alt="" />
                    <img className='h-6 md:h-8' src={image2} alt="" />
                    <img className='h-6 md:h-8' src={image3} alt="" />
                    <img className='h-7 md:h-9' src={image4} alt="" />
                    <img className='h-7 md:h-10' src={image5} alt="" />
                </div>
            </div>
        </div>
    )
}

export default Lowermain
