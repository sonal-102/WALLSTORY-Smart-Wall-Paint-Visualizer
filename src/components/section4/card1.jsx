import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import collectionImage from "./collection.png";

function CollectionCard({
  image = collectionImage,
  alt = "Interior painted in shades from the designer collection",
  eyebrow = "Interior collection",
  title = "Designer Collection",
  description = "Curated shades, timeless combinations and beautiful finishes designed to bring your interiors to life.",
  to = "/products",
  linkLabel = "Explore collection",
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={{ opacity: 0, y: reduceMotion ? 0 : 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: reduceMotion ? 0 : 0.7 }}
      className="group mx-auto mb-8 grid max-w-7xl overflow-hidden rounded-2xl bg-(--beige) md:grid-cols-2"
    >
      <div className="aspect-4/3 overflow-hidden md:aspect-auto md:min-h-105">
        <img
          src={image}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-8 md:p-12 lg:p-16">
        <p className="mb-4 text-sm tracking-widest text-(--terracotta)">
          {eyebrow}
        </p>

        <h3 className="mb-5 font-serif text-3xl text-(--espresso) md:text-5xl">
          {title}
        </h3>

        <p className="mb-8 max-w-md leading-7 text-(--mocha)">{description}</p>

        <Link
          to={to}
          className="group/link inline-flex w-fit items-center gap-2 border-b border-(--cocoa) pb-2 text-(--cocoa) transition-colors hover:border-(--terracotta) hover:text-(--terracotta) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--espresso)"
        >
          {linkLabel}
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

export default CollectionCard;