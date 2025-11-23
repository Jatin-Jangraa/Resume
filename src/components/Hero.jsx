import React from 'react'
import Jatin from '../assets/Jatin.jpg'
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
                      I ama passionate full stack developer with a knack for craftiing robust and scalable web application and Android Apps . With 1.4 years hands-on experience , I have honed my skills in front-end technologies like React . as well as backend technogies like Node.js , Express and MongoDB . My goal is to leverage my expertise to create innovative solutions that drive business growth and deliver exceptional user experience .  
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