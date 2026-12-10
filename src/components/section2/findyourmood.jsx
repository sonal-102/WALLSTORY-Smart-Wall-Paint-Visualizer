import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "react-router-dom";

const MotionLink = motion(Link);

function FindYourMood() {

  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const leftX = useTransform(
    scrollYProgress,
    [0.1, 0.45],
    [-250, 0]
  );

  const leftOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.35],
    [0, 1]
  );

  const leftScale = useTransform(
    scrollYProgress,
    [0.1, 0.45],
    [0.85, 1]
  );

  const rightX = useTransform(
    scrollYProgress,
    [0.1, 0.45],
    [250, 0]
  );

  const rightOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.35],
    [0, 1]
  );

  const rightScale = useTransform(
    scrollYProgress,
    [0.1, 0.45],
    [0.85, 1]
  );

  const cardY = useTransform(
    scrollYProgress,
    [0.2, 0.5],
    [100, 0]
  );

  const cardOpacity = useTransform(
    scrollYProgress,
    [0.2, 0.4],
    [0, 1]
  );

  const cardScale = useTransform(
    scrollYProgress,
    [0.2, 0.5],
    [0.8, 1]
  );

  return (
    <section
      ref={sectionRef}
      className="relative isolate min-h-screen flex items-center justify-center px-4 sm:px-6 py-16 bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{
        backgroundImage: "url('https://img.interiorcompany.com/interior/webproduct/595638682274225933428.png')"
      }}
    >
      <div className="absolute inset-0 bg-white/30 backdrop-blur-[2px]" />

      <div className="relative z-10 w-full max-w-7xl h-[65vh] sm:h-[75vh] min-h-100 flex overflow-hidden rounded-2xl">

        <motion.div
          style={{
            x: leftX,
            opacity: leftOpacity,
            scale: leftScale
          }}
          className="w-1/2 h-full shrink-0"
        >
          <img
            src="https://www.jswpaints.in/sites/default/files/2026-03/bedroom-wall-colours-2.jpg"
            alt="Cozy bedroom"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.div
          style={{
            x: rightX,
            opacity: rightOpacity,
            scale: rightScale
          }}
          className="w-1/2 h-full shrink-0"
        >
          <img
            src="https://d3gq2merok8n5r.cloudfront.net/abhinav/ond-1634120396-Obfdc/1-2025-1736068988-NDPD1/ond-1759736307-rv9SV/wp-1762938713-LJmSs/wp-11-1762938725-1SoMt.jpg"
            alt="Modern bedroom"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.div
          style={{
            y: cardY,
            opacity: cardOpacity,
            scale: cardScale
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] sm:w-[75%] md:w-112.5 bg-[#F5F0E8]/95 backdrop-blur-xl rounded-2xl p-6 sm:p-10 shadow-2xl border border-white/60 flex flex-col items-center text-center"
        >
          <span className="text-[10px] sm:text-xs tracking-[4px] text-[#795548] mb-4">
            DISCOVER YOUR STYLE
          </span>

          <h1 className="text-3xl sm:text-4xl font-bold text-[#3B2418] mb-4">
            Find Your Mood
          </h1>

          <h3 className="text-base sm:text-lg italic text-[#795548] mb-3">
            Every colour tells a story.
          </h3>

          <p className="text-xs sm:text-sm text-[#49382F] leading-relaxed mb-7">
            Discover the colours that feel like you.
            Create spaces that reflect your personality
            and bring your imagination to life.
          </p>

          <MotionLink
            to="/inspiration"
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center rounded-4xl border-(--cocoa) text-(--ivory) px-7 sm:px-8 py-3 border bg-(--cocoa) font-medium tracking-wide hover:bg-(--espresso)  transition-all duration-300"
          >
            Explore Moods →
          </MotionLink>

        </motion.div>
      </div>
    </section>
  );
}

export default FindYourMood;
