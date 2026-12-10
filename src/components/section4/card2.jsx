import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import exteriorImage from "./exterior.png";

function Card2() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={{ opacity: 0, y: reduceMotion ? 0 : 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: reduceMotion ? 0 : 0.7 }}
      className="group mx-auto mb-8 grid max-w-7xl overflow-hidden rounded-2xl bg-(--beige) md:grid-cols-2"
    >
      <div className="aspect-4/3 overflow-hidden md:order-2 md:aspect-auto md:min-h-105">
        <img
          src={exteriorImage}
          alt="Home exterior painted in a fresh new shade"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-8 md:order-1 md:p-12 lg:p-16">
        <p className="mb-4 text-sm tracking-widest text-(--terracotta)">
          Exterior collection
        </p>

        <h3 className="mb-5 font-serif text-3xl text-(--espresso) md:text-5xl">
          Exterior Refresh
        </h3>

        <p className="mb-8 max-w-md leading-7 text-(--mocha)">
          Give your home's exterior a fresh identity with shades that create a
          lasting first impression.
        </p>

        <Link
          to="/products"
          className="group/link inline-flex w-fit items-center gap-2 border-b border-(--cocoa) pb-2 text-(--cocoa) transition-colors hover:border-(--terracotta) hover:text-(--terracotta) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--espresso)"
        >
          Discover more
          <ArrowRight
            size={18}
            aria-hidden="true"
            className="transition-transform group-hover/link:translate-x-1 motion-reduce:transition-none"
          />
        </Link>
      </div>
    </motion.article>
  );
}

export default Card2;