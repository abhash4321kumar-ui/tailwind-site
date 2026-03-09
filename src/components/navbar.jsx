import React from 'react'

const navbar = () => {
    return (
        <div>
            <div className="w-full px-4 md:px-0 h-16 md:h-25 flex justify-between items-center gap-2">

                <div className='h-full w-auto md:w-1/5 flex justify-start md:justify-center items-center px-4 md:px-0'>
                    <h2 className='text-2xl md:text-3xl capitalize font-bold cursor-pointer tracking-tighter'>aura</h2>
                </div>

                {/* Desktop Nav */}
                <div className='hidden md:flex h-full w-3/5 justify-center items-center gap-10'>
                    <h4 className='text-xl font-medium cursor-pointer text-[#131313] capitalize tracking-tight'>feature</h4>
                    <h4 className='text-xl font-medium cursor-pointer text-[#131313] capitalize tracking-tight'>use case</h4>
                    <h4 className='text-xl font-medium cursor-pointer text-[#131313] capitalize tracking-tight'>pricing</h4>
                    <h4 className='text-xl font-medium cursor-pointer text-[#131313] capitalize tracking-tight'>blog</h4>
                </div>

                {/* Desktop Buttons */}
                <div className='hidden md:flex h-full w-1/5 justify-center items-center gap-5'>
                    <button className='px-3 py-1 bg-[#f0f0f0] text-lg font-medium capitalize rounded-sm text-black cursor-pointer hover:shadow-lg'>
                        log in</button>
                    <button className='px-3 py-1 bg-[#010000] text-lg font-medium capitalize rounded-sm text-white cursor-pointer hover:shadow-lg'>
                        signup free</button>
                </div>

                {/* Mobile Hamburger */}
                <div className='flex md:hidden items-center px-4'>
                    <i className="ri-menu-line text-2xl cursor-pointer"></i>
                </div>

            </div>
        </div>
    )
}

export default navbar