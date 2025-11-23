import React from 'react'
import Capture from '../assets/Capture.PNG'
import { FaGithub } from "react-icons/fa6";
import { IoLogoInstagram } from "react-icons/io";
import { FaLinkedin } from "react-icons/fa";
import {motion} from 'framer-motion'

const Navbar = () => {
  return (
   <motion.nav 
           initial={{y:"-100%",opacity:0}}
                   whileInView={{y:0 , opacity:1}}
                   transition={{duration:0.5 }}
   className=' bg-black mb-10 flex py-2 px-5 justify-between lg:px-10  '>

<div>
<img src={Capture} alt=""  className=' h-15 '/>

</div >


<div className='text-white flex items-end gap-10 text-3xl '>
<a href="https://github.com/Jatin-Jangraa"> <FaGithub/></a>
<a href="https://www.instagram.com/jatin_jangr.a?igsh=MTE5enczdnZzeGVnNw%3D%3D&utm_source=qr"><IoLogoInstagram/></a>
<a href="https://www.linkedin.com/in/jatin-jangra-178623378?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"><FaLinkedin/></a>
</div>

   </motion.nav>
  )
}

export default Navbar