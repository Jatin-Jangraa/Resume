import React from 'react'
import {RiReactjsLine} from 'react-icons/ri'
import { IoLogoNodejs } from "react-icons/io5";
import { SiExpress } from "react-icons/si";
import { SiMongodb } from "react-icons/si";
import { SiRedux } from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";
import {motion} from 'framer-motion'

const Technology = () => {
  return (
    <div className='border-b border-neutral-800 pb-14'>

        <motion.h1 
                  initial={{x:100,opacity:0}}
                   whileInView={{x:0 , opacity:1}}
                   transition={{duration:0.9 }}  
        className='my-10 text-center text-4xl'>
    Technologies
        </motion.h1>

        <div className='flex flex-wrap items-center justify-center gap-4'>

            <motion.div
            initial={{y:-8}}
            animate={{y:[8,-8]}}
            transition={{
                duration:1,
                ease:"linear",
                repeat:Infinity,
                repeatType:"reverse"
            }}
            className='rounded-2xl border-4 border-neutral-800 p-1'>
                <RiReactjsLine className='text-6xl text-cyan-400'/>
            </motion.div>





            <motion.div
             initial={{y:-8}}
            animate={{y:[8,-8]}}
            transition={{
                duration:.8,
                ease:"linear",
                repeat:Infinity,
                repeatType:"reverse"
            }}
            className='rounded-2xl border-4 border-neutral-800 p-1'>
                <IoLogoNodejs className='text-6xl text-green-400'/>
            </motion.div>





            <motion.div
             initial={{y:-8}}
            animate={{y:[8,-8]}}
            transition={{
                duration:1,
                ease:"linear",
                repeat:Infinity,
                repeatType:"reverse"
            }}
            className='rounded-2xl border-4 border-neutral-800 p-1'>
                <SiExpress className='text-6xl text-white-100'/>
            </motion.div>






            <motion.div
             initial={{y:-8}}
            animate={{y:[8,-8]}}
            transition={{
                duration:.8,
                ease:"linear",
                repeat:Infinity,
                repeatType:"reverse"
            }}
            className='rounded-2xl border-4 border-neutral-800 p-1'>
                <SiMongodb className='text-6xl text-green-400'/>
            </motion.div>




            <motion.div
             initial={{y:-8}}
            animate={{y:[8,-8]}}
            transition={{
                duration:1,
                ease:"linear",
                repeat:Infinity,
                repeatType:"reverse"
            }}
            className='rounded-2xl border-4 border-neutral-800 p-1'>
                <SiRedux className='text-6xl text-red-400'/>
            </motion.div>




             <motion.div
              initial={{y:-8}}
            animate={{y:[8,-8]}}
            transition={{
                duration:.8,
                ease:"linear",
                repeat:Infinity,
                repeatType:"reverse"
            }}
             className='rounded-2xl border-4 border-neutral-800 p-1'>
                <TbBrandFramerMotion className='text-6xl text-pink-500'/>
            </motion.div>

        </div>

    </div>
  )
}

export default Technology