import React from 'react'

const HeroTwo = () => {
  return (
    <>
      <div className="font-display relative w-full h-screen overflow-hidden rounded-tl-3xl rounded-tr-3xl mx-auto">

        <video
          src="https://cuberto.com/assets/footer/ropes.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        ></video>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="text-white text-8xl capitalize py-6 text-center">
            Have an <br /> idea?
          </h1>
          <button 
          className="px-10 py-4 text-white text-[100px] border-2 border-white rounded-full hover:bg-white hover:text-black transition-all duration-300 cursor-pointer">
            🥸TELL US
          </button>
        </div>
      </div>

    </>
  )
}

export default HeroTwo
