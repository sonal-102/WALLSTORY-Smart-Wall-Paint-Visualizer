import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";


const MotionLink = motion.create(Link);

const Section1 = () => {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 32 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease: "easeOut",
        when: "beforeChildren",
        staggerChildren: reduceMotion ? 0 : 0.12,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.5, ease: "easeOut" },
    },
  };


  const btnBase =
    "inline-flex w-full sm:w-auto items-center justify-center border border-(--cocoa) " +
    "px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base font-semibold tracking-wide " +
    "transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 " +
    "focus-visible:outline-(--espresso)";

  return (
    <section
      aria-labelledby="hero-heading"
      className="
        relative flex w-full min-h-svh items-center justify-center md:justify-start
        bg-cover bg-center bg-no-repeat
        px-4 py-16 sm:px-8 md:px-12 lg:px-20
        bg-[url('https://m.media-amazon.com/images/I/71kuAckc5nL._AC_UF1000,1000_QL80_.jpg')]
        md:bg-[url('https://www.whiteteak.com/media/catalog/product/d/c/dc42-10049_c_.jpg')]
      "
    >
      
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/10 md:bg-transparent"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="
          relative z-20 flex w-full max-w-xl flex-col gap-4
          rounded-xl bg-white/50 p-6 backdrop-blur-md
          shadow-lg shadow-amber-950/10
          sm:p-8 md:max-w-2xl md:p-10 lg:max-w-3xl
        "
      >
        <motion.h1
          id="hero-heading"
          variants={item}
          className="
            text-3xl font-semibold leading-tight text-(--espresso)
            sm:text-4xl lg:text-5xl xl:text-6xl
            text-shadow-sm text-shadow-amber-950/20
          "
        >
          Visualize your walls.
          <br className="hidden sm:block" /> Find your perfect shade.
        </motion.h1>

        <motion.p
          variants={item}
          className="max-w-prose text-base leading-relaxed text-amber-950 sm:text-lg"
        >
          Transform your space with colours that reflect your personality.
          Explore beautiful shades, experiment with combinations and see your
          dream walls come to life.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-2 flex flex-col gap-3 sm:flex-row sm:gap-4"
        >
          <MotionLink
            to="/visualizer"
            whileTap={{ scale: 0.98 }}
            className={`${btnBase} bg-(--cocoa) rounded-4xl border-(--cocoa) text-(--ivory) hover:bg-transparent hover:text-(--cocoa)`}
          >
            Start visualizing
          </MotionLink>

          <MotionLink
            to="/colors"
            whileTap={{ scale: 0.98 }}
            className={`${btnBase} bg-transparent rounded-4xl border-(--cocoa) text-(--espresso) hover:bg-(--cocoa) hover:text-(--ivory)`}
          >
            Explore colours
          </MotionLink>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Section1;