import React from 'react'

const Upparmain = () => {
    return (
        <div>
            <div className='w-full h-auto md:h-7/10 flex justify-center items-center flex-col px-4 md:px-0 py-10 md:py-0'>
                <h2 className='text-4xl sm:text-5xl md:text-7xl text-center capitalize font-medium tracking-tight'>
                    <span className='uppercase'>ai</span> workspace <br /> for <span className='text-[#CD2620]'> creative thinking</span>
                </h2>
                <p className='text-base md:text-lg text-center text-[#3a3a3a] font-normal leading-6 my-3 px-4 md:px-0'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit it repellat eniam architecto <br className='hidden md:block' />
                    Corporis ipsa nisi quo at dignissimos nesciunt corrupti facilis numquam istinctio deleniti voluptate
                </p>

                <div className='flex flex-col sm:flex-row justify-center items-center gap-3 mt-2'>
                    <button className='px-3 py-1 bg-[#010000] text-lg font-normal capitalize rounded-sm text-white cursor-pointer hover:shadow-lg border border-[#010000] border-solid'>
                        try aura free <span className='px-2'><i className="ri-arrow-right-up-line"></i></span>
                    </button>
                    <button className='px-3 py-1 text-lg font-normal capitalize rounded-sm text-black cursor-pointer hover:shadow-lg border border-[#010000] border-solid'>
                        watch demo <span className='px-2'><i className="ri-video-line"></i></span>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Upparmain