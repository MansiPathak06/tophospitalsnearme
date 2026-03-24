import Hero from '@/components/Hero';
import React from 'react';
import HospitalsPage from './hospitals/page';
import Blogs from '@/components/Blogs';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

const page = () => {
  return (
    <div>
      <Hero/>
      <HospitalsPage/>
      <Blogs/>
      <Testimonials/>
      <Footer/>
    </div>
  );
}

export default page;
