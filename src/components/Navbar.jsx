import React from 'react'
import { useState } from 'react'
import { motion } from 'motion/react'


function Navigation() {
    return(
        <ul>
            <li>
                <a href="/">Home</a>
            </li>
            <li>
                <a href="/about">About</a>
            </li>
            <li>
                <a href="/contact">Contact</a>
            </li>
            <li>
                <a href="/maps">QCU Map</a>
            </li>
        </ul>
    )
}

const Navbar = () => {
     const [isOpen, setIsOpen] = useState(false);
    
  return (
    <div className='fixed inset-x-0 z-20 w-full backdrop-blur-lg bg-primary'>
        <div className='mx-auto c-space max-w-7xl'>
            <div className='flex items-center justify-between py-2 sm:py-0'>
                <a href="/" className='text-xl font-bold transition-colors text-neutral-400 hover:text-white'>QCU Maps</a>
                <button onClick={() => setIsOpen(!isOpen)}
                    className='flex cursor-pointer text-neutral-400 hover:text-white focus:outline-none sm:hidden'>
                    <img src={isOpen ? "/assets/close1.png" : "/assets/img/menu.png" } className='w-6 h-6' alt="toggle" />
                </button>
                <nav className='hidden sm:flex'>
                    <Navigation />
                </nav>
            </div>
        </div>

        {isOpen && (
            <motion.div
                className='block overflow-hidden text-center sm:hidden'
                initial={{opacity: 0, height: 0}}
                animate={{opacity: 1, x: 0}}
                transition={{duration: 1}}
                style={{maxHeight: "100vh"}}
                
            >
                <nav className='pb-5'>
                    <Navigation />
                </nav>
            </motion.div>
        )}
    </div>

  )
}

export default Navbar