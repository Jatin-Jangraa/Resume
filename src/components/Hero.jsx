import React from 'react'
import Image from '../assets/Image.jpg'
import {motion} from 'framer-motion'
const Hero = () => {
  return (
    // mainox
    <div className=' pb-4 px-5 lg:px-10 border-b border-neutral-900  '>

            {/* main-comtainer     */}
           <div className='flex flex-wrap '>

            {/* itembox */}
            <div className='lg:w-1/2 lg:pl-20 w-full '>
                <div className='flex flex-col items-center lg:items-start'>
                    <motion.h1 
                   initial={{x:-100,opacity:0}}
                   animate={{x:0 , opacity:1}}
                   transition={{duration:0.5 ,delay:.5}}
                    className='pb-10 mt-5 text-5xl font-thin tracking-tight lg:text-6xl '>Jatin Jangra</motion.h1>

                    <motion.span
                     initial={{x:-100,opacity:0}}
                   animate={{x:0 , opacity:1}}
                   transition={{duration:0.5 ,delay:.8}}                    
                    className='bg-gradient-to-r from-pink-300 via-slate-500 to-purple-500 bg-clip-text lg:text-4xl text-3xl tracking-tight text-transparent'>Full Stack Developer</motion.span>
                   
                   
                    <motion.p
                       initial={{x:-100,opacity:0}}
                   animate={{x:0 , opacity:1}}
                   transition={{duration:0.5 ,delay:.9}} 
                    className='my-2  max-w-xl py-6 font-light tracking-tight '>
                      I am a dedicated Full Stack Developer with a strong passion for building robust, scalable, and user-friendly web and mobile applications. With 1.4 years of hands-on experience, I have developed strong expertise in front-end technologies like React and React Native, along with backend technologies such as Node.js, Express, and MongoDB.
                      I focus on delivering clean, efficient, and optimized solutions that enhance business performance and offer seamless user experiences. My goal is to continuously grow as a developer while contributing to innovative projects that create real impact.
                    </motion.p>
                </div>
            </div>


            {/* itembox */}
              <div className='w-full lg:w-1/2 lg:pl-20'>
              <motion.div
                 initial={{x:100,opacity:0}}
                   animate={{x:0 , opacity:1}}
                   transition={{duration:0.9 ,delay:.8}}  
              className='flex justify-center '>
               
                <img className='h-80  bg-cover mt-5 rounded-3xl ' src={Image} alt="" />  
              </motion.div>
             </div>
        </div>
    </div>
  )
}

export default Hero