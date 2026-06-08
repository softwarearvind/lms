import React from 'react'
import Layout from '../common/Layout'
import Hero from '../common/Hero'
import Catagury from '../common/Catagury'
import FeaturedCourses from '../common/FeaturedCourses'

const Home = () => {
  return (
    <Layout>
         <Hero/>
         <Catagury/>
         <FeaturedCourses/>
    </Layout>
  )
}

export default Home
