import { motion } from "motion/react";

const ContactUs = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="bg-(--beige) m-5 max-w-7xl p-5 md:p-8 mx-auto mb-14 flex flex-col md:flex-row rounded-2xl"
    >

      <div className="p-4 w-full flex flex-col justify-center">

        <h2 className="p-2 text-3xl md:text-5xl text-(--espresso) font-semibold">
          Discover What's New
        </h2>

        <h3 className="p-2 text-(--mocha) tracking-[0.2rem] md:tracking-[0.3rem] md:text-lg border-b border-(--taupe)">
          A LITTLE INSPIRATION, DELIVERED
        </h3>

        <p className="text-(--espresso) leading-relaxed text-sm mt-3">
          Stay connected with the latest colour trends, inspiring spaces,
          fresh collections and expert tips to make every corner feel like yours.
          <br />
          Be the first to discover what's new in the world of colours!
        </p>

      </div>

      <div className="m-4 flex items-center justify-center p-4 md:p-7 w-full">

        <div className="p-2 rounded-4xl bg-(--ivory) border border-(--taupe) flex flex-row gap-2 w-full max-w-xl">

          <input
            type="email"
            placeholder="Your Email Address"
            className="w-full min-w-0 flex-1 px-4 py-3 bg-transparent text-(--espresso) placeholder:text-(--mocha) outline-none"
          />

          <button className="bg-(--cocoa) text-(--ivory) px-6 sm:px-8 py-3 border border-(--espresso) font-semibold rounded-4xl tracking-wide hover:bg-(--espresso) transition-all duration-300">
            Subscribe
          </button>

        </div>

      </div>

    </motion.div>
  );
};

export default ContactUs;