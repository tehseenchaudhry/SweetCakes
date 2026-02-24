import React from 'react'
import Hero from '../components/home/Hero'
import FeaturedCakes from '../components/home/FeaturedCakes'
import CakeCategories from '../components/home/CakeCategories'
import WhyChooseUs from '../components/home/WhyChooseUs'

const Home = () => {
  return (
    <>
    <Hero/>
    <FeaturedCakes/>
    <WhyChooseUs/> 
    <CakeCategories/>
    </>
  )
}

export default Home