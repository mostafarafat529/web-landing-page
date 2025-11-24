
import './App.css'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import Features from './components/Features'
import Workflow from './components/Workflow'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <>
    <div className='app'>
      <Navbar/>
      <HeroSection/>
      <Features/>
      <Workflow/>
      <Pricing/>
      <Testimonials/>
      <Footer/>
    </div>
    </>
  )
}

export default App
