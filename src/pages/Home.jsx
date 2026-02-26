import { useState } from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../components/Herosection'
import HeroSection2 from '../components/Herosection2'
import HeroSection3 from '../components/Herosection3'
import Footer from '../components/Footer'




function Home() {

  return (
    <>
      <Navbar/>
      <HeroSection/>
      <HeroSection2/>
      <HeroSection3/>
      <Footer/>
     
    </>
  )
}

export default Home
