import React from 'react'
import Navbar from "./components/navbar";
import Lowermain from "./components/lower";
import Upparmain from "./components/Main-section/Upparmain";


const App = () => {
  return (
    <div className='min-h-screen w-full relative overflow-hidden bg-white'>

      <div className="absolute -bottom-20 -left-20 w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full bg-gradient-to-tr from-orange-300 via-rose-200 to-transparent opacity-60 blur-3xl" />
      <div className="absolute -top-20 -right-20 w-[200px] h-[200px] md:w-[400px] md:h-[400px] rounded-full bg-gradient-to-bl from-pink-200 via-orange-100 to-transparent opacity-50 blur-3xl" />

      <div className="relative z-10 h-full w-full">

        {/* Navbar */}
        <Navbar />

        {/* Hero Section */}
        <div className='w-full flex justify-evenly items-center flex-col py-8 md:py-0 md:h-[calc(100vh-6.25rem)]'>

         <div>
          <Upparmain />
         </div>

          {/* Logos */}
          <div>
            <Lowermain />
          </div>

        </div>

      </div>
    </div>
  )
}

export default App