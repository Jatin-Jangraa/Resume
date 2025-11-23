import React from 'react'
import Dev from '../assets/Dev.jpg'
import {motion}from 'framer-motion'
const About = () => {
  return (
   <div className='border-b border-neutral-900 lg:px-20 pb-20' >

    <motion.h1
                  initial={{y:100,opacity:0}}
                   animate={{y:0 , opacity:1}}
                   transition={{duration:0.9 ,delay:.8}}  
    className='mt-8 mb-15 text-center text-4xl'>
        About <span className='text-neutral-500'>Me</span>
    </motion.h1>

        <div className='flex flex-wrap'>
            <motion.div
               initial={{x:-100,opacity:0}}
                   whileInView={{x:0 , opacity:1}}
                   transition={{duration:0.6}}  
            className='w-full lg:w-1/2  lg:p-8  mb-15 lg:mb-0'>
            <div className='flex items-center justify-center'>
                <img className='rounded-2xl h-50 ' src={Dev} alt="" />

            </div>
            </motion.div>

            <motion.div
                 initial={{x:100,opacity:0}}
                   whileInView={{x:0 , opacity:1}}
                   transition={{duration:0.5 }}  
            className='w-full lg:w-1/2'>
            <div className='flex justify-center lg:justify-start'>
                <p>I am adedicated and versatile full stack developer with a passion for creating and user-friendly web applications. I have worked with a variety of technologies, including React , React Native , Node.js , and MongoDB . My journey in web dovelopment began with a deep curiosity for how thing works mand it has evolved into a career where I continuously strive to learn and adapt to new challenges. I thrive in collaborative environments and enjoy solving complex problens to deliver high-quality solutions . Outside of coding, I enjoy staying active , exploring new technologies , and contributing to open-source projects.</p>
            </div>

            </motion.div>

        </div>

   </div>
  )
}

export default About