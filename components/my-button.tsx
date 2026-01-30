"use client"
import {motion} from "motion/react"

function MyButton() {
  return (
    <motion.button 
        whileHover={{
            rotateX: 25,
            rotateY: 10,
            boxShadow: "0px 20px 50px rgba(8,112,184,0.7)",
            y: -5,
        }}
        whileTap={{
            y: 0,
        }}
        style={{
            translateZ: 100,
        }}
        transition={{
            duration: 0.3 ,
            ease: "easeInOut"
        }}
        className="group relative px-12 py-4 bg-black text-neutral-500 rounded-lg shadow-[0px_1px_4px_0px_rgba(255,255,255,0.1)_inset,0px_-1px_2px_0px_rgba(255,255,255,0.1)_inset] transition border border-neutral-800 hover:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2">
        <span className="group-hover:text-cyan-500 transition-colors duration-300">
            Click me
        </span>
      <span className='absolute inset-x-0 bottom-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent h-px w-3/4 mx-auto'></span>
      <span className='absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 inset-x-0 bottom-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent h-[4px] w-full mx-auto blur-sm'></span>
    </motion.button>
  )
}

export default MyButton


//initial, animate, exit