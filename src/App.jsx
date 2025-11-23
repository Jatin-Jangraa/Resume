import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Technology from './components/Technology'
import Project from './components/Project'
import Contact from './components/Contact'


const App = () => {
  return (
     <div className='bg-black h-screen overflow-x-hidden  px-3  overflow-y-visible scroll-smooth  no-scrollbar ' >
        <Navbar/>

        <Hero/>


        <About/>


        <Technology/>

        <Project/>

        <Contact/>

    </div>
  )
}

export default App