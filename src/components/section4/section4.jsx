import React from 'react'
import { motion } from "motion/react";

import Card1 from './card1';
import Card2 from './card2';
import ContactUs from './contactus';

function Section4() {
  return (
    <section className="bg-[#F5F0E8] px-6 md:px-16 py-24">
      <div className="max-w-7xl mx-auto mb-14">

        <p className="text-xs tracking-[0.4em] text-[#956B54] mb-4">
          EXPLORE OUR WORLD
        </p>

        <h2 className="text-4xl md:text-6xl text-[#3B2418] font-semibold">
          Colours for Every Vision
        </h2>

      </div>

      <Card1/>
        <Card2/>

      <ContactUs/>
    </section>
  );
}

export default Section4;