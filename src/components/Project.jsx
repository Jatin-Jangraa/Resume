import React from 'react'
import { Projects } from '../assets/Data'
import { FaLink } from "react-icons/fa6";
import {motion} from 'framer-motion'

const Project = () => {
  return (
    <div className='border-b border-netural-900 py-5'>

        <motion.h1
                  initial={{x:-100,opacity:0}}
                   whileInView={{x:0 , opacity:1}}
                   transition={{duration:0.9 }}  
        className=' my-15 text-center text-4xl '>Projects</motion.h1>

        <div>
            {Projects.map((itm,index)=>{
              return(
              <> 
              <div key={index} className='mb-10 flex flex-wrap items-center lg:justify-center'>
               
                <motion.div  
                 initial={{x:-100,opacity:0}}
                   whileInView={{x:0 , opacity:1}}
                   transition={{duration:0.5 }}  
                className='w-full lg:w-1/4 '>
                    <img src={itm.image} className='mb-6 rounded' width={150} height={150} alt="Project" />
                </motion.div>
             
                
                <motion.div  
                  initial={{x:100,opacity:0}}
                   whileInView={{x:0 , opacity:1}}
                   transition={{duration:0.5 }}
                className='w-full max-w-xl lg:w-3/4 '>
                <div className='w-full flex justify-between items-center'>
                   <h6 className='mb-2 font-semibold'>{itm.title}</h6>
                  <motion.a
                     initial={{y:-50,opacity:0}}
                   whileInView={{y:0 , opacity:1}}
                   transition={{duration:0.5 }}
                  href={itm.url} className= ' cursor-pointer flex bg-neutral-900 gap-2 px-3 rounded-3xl items-center'>
                     <span 
                   
                     >Link </span><span> <FaLink/> </span>
                  </motion.a>
                </div>
                  <p className='my-4 text-neutral-400'>{itm.description}</p>
                  {itm.technogies.map((text,index)=>{
                    return(<span key={index} className='mr-2 rounded bg-neutral-900 px-2 py-1 text-sm font-medium  text-purple-900 '>{text}</span>)
                  })}
                </motion.div>


              </div>
              </>
                )
              
            })}
        </div>

    </div>
  )
}

export default Project