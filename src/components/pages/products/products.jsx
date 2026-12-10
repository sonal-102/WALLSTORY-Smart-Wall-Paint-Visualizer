
import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ShoppingBag, Heart, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useFavourites } from "../../../context/favcontext";

const categories = [
  "All Products",
  "Interior Paints",
  "Exterior Paints",
  "Primers",
  "Special Finishes"
];

const products = [
  {
    id: "signature-interior",
    name: "Signature Interior Emulsion",
    category: "Interior Paints",
    description: "Smooth, elegant walls with a refined matte finish.",
    price: "₹1,499",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace",
    tag: "BESTSELLER"
  },
  {
    id: "luxury-velvet",
    name: "Luxury Velvet Finish",
    category: "Special Finishes",
    description: "A soft velvet texture that adds depth to your walls.",
    price: "₹1,899",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
    tag: "PREMIUM"
  },
  {
    id: "weather-shield",
    name: "Weather Shield Exterior",
    category: "Exterior Paints",
    description: "Long-lasting protection with beautiful exterior colour.",
    price: "₹1,799",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
    tag: "DURABLE"
  },
  {
    id: "wall-primer",
    name: "Wall Primer Pro",
    category: "Primers",
    description: "A reliable foundation for an even, lasting finish.",
    price: "₹899",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d",
    tag: "ESSENTIAL"
  },
  {
    id: "soft-touch",
    name: "Soft Touch Matte",
    category: "Interior Paints",
    description: "Understated elegance for contemporary interiors.",
    price: "₹1,299",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6",
    tag: "POPULAR"
  },
  {
    id: "textured-stone",
    name: "Textured Stone Finish",
    category: "Special Finishes",
    description: "Create statement walls with natural-looking texture.",
    price: "₹2,199",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea",
    tag: "NEW"
  }
];

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All Products");

  const { toggleFavourite, isFavourite } = useFavourites();
  const navigate = useNavigate();

  const filteredProducts =
    selectedCategory === "All Products"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  return (
    <div className="bg-(--ivory) text-(--espresso)">

      <section className="relative px-6 md:px-16 py-16">

        <button
          onClick={() => navigate("/")}
          aria-label="Go to Home"
          className="absolute top-5 left-6 md:left-16 z-10 p-2 rounded-full text-(--mocha) hover:bg-(--beige) hover:text-(--espresso) transition-all duration-300"
        >
          <Home size={21} strokeWidth={1.7} />
        </button>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            <span className="text-xs tracking-[4px] text-(--mocha)">
              THE WALLSTORY COLLECTION
            </span>

            <h1 className="text-5xl md:text-7xl font-serif mt-6 leading-tight">
              Thoughtful
              <br />
              Products.
              <br />
              Timeless Spaces.
            </h1>

            <p className="text-(--mocha) mt-6 max-w-lg leading-8">
              Explore carefully curated paints and finishes
              designed to bring beauty, personality and
              lasting elegance to every corner of your home.
            </p>

            <button
              onClick={() =>
                document.getElementById("products")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-8 px-8 py-3 rounded-full bg-(--cocoa) text-(--ivory) hover:bg-(--espresso) transition-all"
            >
              Explore Collection →
            </button>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="h-87.5 md:h-130 overflow-hidden rounded-3xl"
          >

            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"
              alt="Elegant modern interior"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />

          </motion.div>

        </div>

      </section>

      <section className="bg-(--beige) px-6 md:px-16 py-16">

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">

          <div>
            <h3 className="font-serif text-2xl">Thoughtful Quality</h3>
            <p className="text-sm text-(--mocha) mt-3">
              Products selected with attention to detail.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-2xl">Beautiful Finishes</h3>
            <p className="text-sm text-(--mocha) mt-3">
              Finishes that bring your walls to life.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-2xl">Endless Possibilities</h3>
            <p className="text-sm text-(--mocha) mt-3">
              Find the right look for every space.
            </p>
          </div>

        </div>

      </section>

      <section id="products" className="px-6 md:px-16 py-20">

        <div className="max-w-7xl mx-auto">

          <div className="text-center">

            <span className="text-xs tracking-[4px] text-(--mocha)">
              EXPLORE OUR RANGE
            </span>

            <h2 className="text-4xl md:text-5xl font-serif mt-4">
              Products Made for Beautiful Spaces.
            </h2>

            <p className="text-(--mocha) mt-5 max-w-xl mx-auto leading-7">
              From everyday essentials to premium finishes,
              discover products that help bring your vision to life.
            </p>

          </div>

          <div className="flex flex-wrap justify-center gap-3 mt-12">

            {categories.map((category) => (

              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-3 rounded-full border border-(--mocha) text-sm transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-(--espresso) text-(--ivory)"
                    : "text-(--espresso) hover:bg-(--taupe)"
                }`}
              >
                {category}
              </button>

            ))}

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">

            {filteredProducts.map((product, index) => (

              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group"
              >

                <div className="relative h-87.5 overflow-hidden rounded-2xl">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  <span className="absolute top-5 left-5 bg-(--ivory) text-(--espresso) text-[10px] tracking-[2px] px-4 py-2 rounded-full">
                    {product.tag}
                  </span>

                  <div className="absolute bottom-5 right-5 flex gap-3">

                    <button
                      onClick={() =>
                        toggleFavourite({
                          ...product,
                          title: product.name,
                          type: "Product"
                        })
                      }
                      aria-label={
                        isFavourite(product.id)
                          ? "Remove from favourites"
                          : "Add to favourites"
                      }
                      className="p-4 rounded-full bg-(--ivory) text-(--espresso) hover:bg-(--dusty-rose) transition-all"
                    >
                      <Heart
                        size={19}
                        fill={isFavourite(product.id) ? "currentColor" : "none"}
                        className={isFavourite(product.id) ? "text-(--cocoa)" : ""}
                      />
                    </button>

                    <button
                      className="p-4 rounded-full bg-(--ivory) text-(--espresso) hover:bg-(--cocoa) hover:text-white transition-all"
                    >
                      <ShoppingBag size={19} />
                    </button>

                  </div>

                </div>

                <div className="flex justify-between items-start mt-5">

                  <div>
                    <p className="text-xs tracking-wider text-(--mocha)">
                      {product.category}
                    </p>

                    <h3 className="font-serif text-2xl mt-2">
                      {product.name}
                    </h3>

                    <p className="text-sm text-(--mocha) mt-2 leading-6">
                      {product.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="mt-1 shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />

                </div>

                <p className="font-medium mt-4">
                  Starting at {product.price}
                </p>

              </motion.div>

            ))}

          </div>

          {filteredProducts.length === 0 && (
            <p className="text-center text-(--mocha) py-16">
              No products found.
            </p>
          )}

        </div>

      </section>

      <section className="bg-(--beige) px-6 md:px-16 py-24">

        <div className="max-w-5xl mx-auto text-center">

          <span className="text-xs tracking-[4px] text-(--mocha)">
            LET'S CREATE SOMETHING BEAUTIFUL
          </span>

          <h2 className="font-serif text-4xl md:text-6xl mt-6 leading-tight">
            Every Beautiful Space
            <br />
            Begins with a Choice.
          </h2>

          <p className="text-(--mocha) max-w-xl mx-auto mt-6 leading-7">
            Find your favourite shades, explore beautiful finishes
            and take the first step towards a space that feels like you.
          </p>

          <a
            href="/colors"
            className="inline-block mt-8 px-9 py-4 rounded-full bg-(--cocoa) text-(--ivory) hover:bg-(--espresso) transition-all"
          >
            Discover Colours →
          </a>

        </div>

      </section>

    </div>
  );
}

export default Products;