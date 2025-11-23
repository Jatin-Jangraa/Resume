import React from 'react'
import {motion}from 'framer-motion'
const Contact = () => {
  return (
    <div className='border-b border-neutral-900 pb-20'>
        <motion.h1 
         initial={{x:100,opacity:0}}
                   whileInView={{x:0 , opacity:1}}
                   transition={{duration:0.5 }}
        className='my-10 text-center text-4xl'>Get in Touch</motion.h1>
        <div className='text-center tracking-tight'>
            <motion.p 
             initial={{x:-100,opacity:0}}
                   whileInView={{x:0 , opacity:1}}
                   transition={{duration:0.5 }}
            className=' my-4'> VPO Bhodia Khera Fatehabad , Haryana  </motion.p>
            <motion.p 
              initial={{x:100,opacity:0}}
                   whileInView={{x:0 , opacity:1}}
                   transition={{duration:0.5 }}
            className='my-4'> +91 8571024744</motion.p>
            <motion.p 
              initial={{y:80,opacity:0}}
                   whileInView={{y:0 , opacity:1}}
                   transition={{duration:0.5 }}
            className='my-4 underline'> jatin12468@gmail.com</motion.p>
        </div>
    </div>
  )
}

export default Contact