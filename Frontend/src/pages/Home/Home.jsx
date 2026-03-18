import React from 'react'
import Hero from '../../components/Hero/Hero';
import AboutUs from '../../components/AboutUs/AboutUs';
import Services from '../../components/Services/Services';
import Testimonials from '../../components/Testimonials/Testimonials';
import ContactUs from '../../components/ContactUs/ContactUs';
import Work from '../../components/Work/Work';
import EventsGallery from '../../components/EventsGallery/EventsGallery';
import LatestNews from '../../components/LatestNews/LatestNews';

const Home = () => {
  return (
    <main>
      <Hero />
      <AboutUs />
      <Work/>
      <Services />
      <EventsGallery/>
      <LatestNews />
      <Testimonials />
      <ContactUs />
    </main>
  )
}

export default Home
