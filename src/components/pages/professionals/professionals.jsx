import React from "react";
import { ArrowUpRight, Home } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

const professionals = [
  {
    title: "Painting Contractors",
    description: "Professional painting solutions, product guidance and resources for quality projects.",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828",
    link: "#resources"
  },
  {
    title: "Architects & Designers",
    description: "Discover colour palettes, finishes and inspiration for thoughtfully designed spaces.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
    link: "#resources"
  },
  {
    title: "Property Managers",
    description: "Explore practical solutions for maintaining and transforming residential spaces.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
    link: "#resources"
  }
];

const Professionals = () => {
  const navigate = useNavigate();

  return (
    <main className="bg-(--ivory) text-(--espresso)">

      <section className="relative h-137.5 md:h-162.5 overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"
          alt="Elegant modern interior"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40" />

        <button
          onClick={() => navigate("/")}
          aria-label="Go to Home"
          className="absolute top-6 left-6 md:left-16 z-20 p-2 rounded-full text-(--ivory) hover:bg-white/20 transition-all duration-300"
        >
          <Home size={21} strokeWidth={1.7} />
        </button>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-16 flex flex-col justify-center text-(--ivory)"
        >
          <span className="text-xs tracking-[4px] mb-6">
            WALLSTORY PROFESSIONAL
          </span>

          <h1 className="font-serif text-5xl md:text-7xl max-w-3xl leading-tight">
            Better Spaces.
            <br />
            Built Together.
          </h1>

          <p className="mt-6 max-w-xl text-base md:text-lg leading-8 text-white/90">
            Thoughtful products, expert resources and colour inspiration
            for the people who transform spaces.
          </p>

          <a
            href="#professionals"
            className="mt-9 w-fit px-8 py-4  transition-all flex items-center gap-3 border rounded-4xl border-(--ivory) hover:bg-(--ivory) hover:text-(--espresso) "
          >
            EXPLORE PROFESSIONALS
            <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </section>

      <section id="professionals" className="px-6 md:px-16 py-20 md:py-28">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <span className="text-xs tracking-[4px] text-(--mocha)">
              WHO WE WORK WITH
            </span>

            <h2 className="font-serif text-4xl md:text-5xl mt-5">
              Made for Professionals
            </h2>

            <p className="text-(--mocha) max-w-2xl mx-auto mt-5 leading-7">
              Every professional brings a different vision.
              Find the resources and inspiration to bring yours to life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {professionals.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-white shadow-sm group"
              >
                <div className="h-65 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <div className="p-7">
                  <h3 className="font-serif text-2xl">
                    {item.title}
                  </h3>

                  <p className="text-sm text-(--mocha) leading-6 mt-4 min-h-18">
                    {item.description}
                  </p>

                  <a
                    href={item.link}
                    className="inline-flex items-center gap-2 mt-6 text-xs font-semibold tracking-wide text-(--cocoa) hover:text-(--espresso) "
                  >
                    EXPLORE MORE
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.article>
            ))}

          </div>
        </div>
      </section>

      <section id="resources" className="bg-(--beige) px-6 md:px-16 py-20 md:py-24">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <span className="text-xs tracking-[4px] text-(--mocha)">
              EVERYTHING YOU NEED
            </span>

            <h2 className="font-serif text-4xl md:text-5xl mt-5">
              Tools & Resources
            </h2>

            <p className="text-(--mocha) mt-5 max-w-2xl mx-auto leading-7">
              Discover useful tools, products and expert resources
              to help you deliver beautiful projects.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {[
              {
                title: "Colour Tools",
                description: "Explore colour palettes and discover shades that bring your ideas to life.",
                image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38",
                button: "EXPLORE COLOURS",
                link: "/colors"
              },
              {
                title: "Interior Products",
                description: "Discover products and finishes designed to elevate your interiors.",
                image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6",
                button: "BROWSE PRODUCTS",
                link: "/products"
              },
              {
                title: "Painting Guides",
                description: "Learn about painting techniques, preparation and wall maintenance.",
                image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828",
                button: "EXPLORE GUIDES",
                link: "/tips"
              },
              {
                title: "Technical Resources",
                description: "Find helpful information and guidance for your next painting project.",
                image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e",
                button: "VIEW RESOURCES",
                link: "/tips"
              }
            ].map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="bg-(--ivory) group"
              >
                <div className="h-47.5 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <div className="p-6 text-center">
                  <h3 className="font-serif text-xl">
                    {item.title}
                  </h3>

                  <p className="text-sm text-(--mocha) leading-6 mt-3 min-h-18">
                    {item.description}
                  </p>

                  <a
                    href={item.link}
                    className="inline-flex items-center gap-2 mt-5 px-5 py-3 bg-(--cocoa) text-(--ivory) text-xs tracking-wide hover:bg-(--espresso) transition-all rounded-4xl"
                  >
                    {item.button}
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </motion.article>
            ))}

          </div>
        </div>
      </section>

    </main>
  );
};

export default Professionals;