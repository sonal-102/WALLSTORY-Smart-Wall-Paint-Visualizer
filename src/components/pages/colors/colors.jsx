import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Home, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ColorCarousel from "./colorcarousel";
import { useFavourites } from "../../../context/favcontext";
import { Link } from "react-router-dom";
function Colors() {
  const [selectedFamily, setSelectedFamily] = useState("All");
  const navigate = useNavigate();

  const { toggleFavourite, isFavourite } = useFavourites();

  const colourFamilies = [
    "All",
    "Neutrals",
    "Whites",
    "Browns",
    "Blues",
    "Greens",
    "Pinks",
    "Reds"
  ];

  const shades = [
    { name: "Warm Ivory", hex: "#F5F0E8", family: "Neutrals" },
    { name: "Soft Beige", hex: "#E4DDD1", family: "Neutrals" },
    { name: "Almond Cream", hex: "#E8DCCB", family: "Neutrals" },
    { name: "Linen", hex: "#D8CBBB", family: "Neutrals" },
    { name: "Mushroom", hex: "#B9AA99", family: "Neutrals" },
    { name: "Pebble Grey", hex: "#B8B2A9", family: "Neutrals" },
    { name: "Oat Milk", hex: "#EDE3D2", family: "Neutrals" },
    { name: "Sandstone", hex: "#CBBBA5", family: "Neutrals" },

    { name: "Pure White", hex: "#FAF9F6", family: "Whites" },
    { name: "Cloud White", hex: "#F4F3EF", family: "Whites" },
    { name: "Pearl White", hex: "#F1EDE5", family: "Whites" },
    { name: "Vanilla White", hex: "#F5EBD8", family: "Whites" },
    { name: "Snow White", hex: "#FFFFFF", family: "Whites" },
    { name: "Antique White", hex: "#EDE0CC", family: "Whites" },

    { name: "Mocha", hex: "#795548", family: "Browns" },
    { name: "Espresso", hex: "#3B2418", family: "Browns" },
    { name: "Cocoa Brown", hex: "#6B351C", family: "Browns" },
    { name: "Walnut", hex: "#5C4033", family: "Browns" },
    { name: "Caramel", hex: "#B98255", family: "Browns" },
    { name: "Chestnut", hex: "#954535", family: "Browns" },
    { name: "Coffee Bean", hex: "#4B3621", family: "Browns" },
    { name: "Toffee", hex: "#A67B5B", family: "Browns" },

    { name: "Sky Blue", hex: "#A7C7D9", family: "Blues" },
    { name: "Powder Blue", hex: "#B8D3E0", family: "Blues" },
    { name: "Dusty Blue", hex: "#8299A9", family: "Blues" },
    { name: "Ocean Blue", hex: "#547C91", family: "Blues" },
    { name: "Navy Blue", hex: "#263C50", family: "Blues" },
    { name: "Denim Blue", hex: "#647F99", family: "Blues" },
    { name: "Ice Blue", hex: "#D5E5EA", family: "Blues" },
    { name: "Slate Blue", hex: "#667788", family: "Blues" },

    { name: "Sage Green", hex: "#9BA58B", family: "Greens" },
    { name: "Olive Green", hex: "#80845B", family: "Greens" },
    { name: "Forest Green", hex: "#405D45", family: "Greens" },
    { name: "Mint Green", hex: "#C3D5C0", family: "Greens" },
    { name: "Eucalyptus", hex: "#829581", family: "Greens" },
    { name: "Moss Green", hex: "#69775B", family: "Greens" },
    { name: "Pistachio", hex: "#C5CBA5", family: "Greens" },
    { name: "Deep Emerald", hex: "#315C50", family: "Greens" },

    { name: "Dusty Rose", hex: "#C9A69A", family: "Pinks" },
    { name: "Blush Pink", hex: "#E8C5C0", family: "Pinks" },
    { name: "Rose Beige", hex: "#D5B2A8", family: "Pinks" },
    { name: "Muted Mauve", hex: "#B58D99", family: "Pinks" },
    { name: "Peach Pink", hex: "#E8B9A5", family: "Pinks" },
    { name: "Vintage Rose", hex: "#AA777D", family: "Pinks" },
    { name: "Soft Coral", hex: "#E6A99A", family: "Pinks" },

    { name: "Terracotta", hex: "#B87961", family: "Reds" },
    { name: "Burnt Sienna", hex: "#A05236", family: "Reds" },
    { name: "Brick Red", hex: "#9E5145", family: "Reds" },
    { name: "Rust", hex: "#A65D3F", family: "Reds" },
    { name: "Wine Red", hex: "#713B46", family: "Reds" },
    { name: "Clay Red", hex: "#C47C68", family: "Reds" },
  ];

  const filteredShades =
    selectedFamily === "All"
      ? shades
      : shades.filter(
          (shade) => shade.family === selectedFamily
        );

  return (
    <div className="bg-white text-(--espresso)">

      <section className="relative min-h-[65vh] bg-[#F5F0E8]">

        <button
          onClick={() => navigate("/")}
          aria-label="Go to Home"
          className="absolute top-6 left-6 md:left-16 z-10 p-2 rounded-full text-(--mocha) hover:bg-(--beige) hover:text-(--espresso) transition-all duration-300"
        >
          <Home size={21} strokeWidth={1.7} />
        </button>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid row-start-1 md:grid-cols-2 justify-center items-center gap-10 lg:gap-14">

            <div className="flex flex-col justify-center min-w-0">

              <span className="text-xs tracking-[4px] text-(--mocha)">
                THE ART OF COLOUR
              </span>

              <h1 className="text-5xl xl:text-6xl font-serif mt-6 leading-[1.15]">
                Discover the Perfect
                <br />
                Colour for Your Space.
              </h1>

              <p className="text-(--mocha) mt-6 max-w-lg leading-7">
                Explore a world of beautiful shades, discover
                combinations and find the colours that make
                your space feel like home.
              </p>

              <button
                onClick={() =>
                  document.getElementById("all-colours")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="mt-8 w-fit px-8 py-3 rounded-full bg-(--cocoa) text-(--ivory) hover:bg-(--espresso) transition-all"
              >
                Explore All Colours →
              </button>

            </div>

            <div className="w-full min-w-0">
              <ColorCarousel />
            </div>

          </div>

        </motion.div>

      </section>

      <section className="colorfamilies px-6 md:px-20 py-16 bg-white">

        <div className="max-w-7xl mx-auto">

          <span className="text-xs tracking-[4px] text-(--mocha)">
            FIND YOUR SHADE
          </span>

          <h2 className="text-4xl md:text-5xl font-serif mt-4 mb-10">
            Explore Colour Families
          </h2>

          <div className="flex flex-wrap gap-3">

            {colourFamilies.map((family) => (

              <button
                key={family}
                onClick={() => setSelectedFamily(family)}
                className={`px-6 py-3 rounded-full border border-(--mocha) transition-all duration-300 ${
                  selectedFamily === family
                    ? "bg-(--espresso) text-(--ivory)"
                    : "text-(--espresso) hover:bg-(--taupe)"
                }`}
              >
                {family}
              </button>

            ))}

          </div>

        </div>

      </section>

      <section
        id="all-colours"
        className="px-6 md:px-20 py-20 bg-white"
      >

        <div className="max-w-7xl mx-auto">

          <div className="flex justify-between items-end mb-10">

            <div>
              <span className="text-xs tracking-[4px] text-(--mocha)">
                EXPLORE THE PALETTE
              </span>

              <h2 className="text-4xl font-serif mt-3">
                {selectedFamily === "All"
                  ? "All Paint Colours"
                  : `${selectedFamily} Shades`}
              </h2>
            </div>

            <p className="hidden md:block text-sm text-(--mocha)">
              {filteredShades.length} shades
            </p>

          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">

            {filteredShades.map((shade) => (

              <div
                key={shade.name}
                className="group"
              >

                <div
                  style={{ backgroundColor: shade.hex }}
                  className="relative h-36 sm:h-48 rounded-xl shadow-sm group-hover:scale-[1.02] transition-transform duration-300"
                >

                  <button
                    onClick={() =>
                      toggleFavourite({
                        ...shade,
                        id: `colour-${shade.name.toLowerCase().replace(/\s+/g, "-")}`,
                        title: shade.name,
                        type: "Colour",
                        category: shade.family
                      })
                    }
                    aria-label={
                      isFavourite(`colour-${shade.name.toLowerCase().replace(/\s+/g, "-")}`)
                        ? "Remove from favourites"
                        : "Add to favourites"
                    }
                    className="absolute top-3 right-3 p-3 rounded-full bg-white text-(--espresso) shadow-sm hover:bg-(--dusty-rose) transition-all"
                  >

                    <Heart
                      size={19}
                      fill={
                        isFavourite(`colour-${shade.name.toLowerCase().replace(/\s+/g, "-")}`)
                          ? "currentColor"
                          : "none"
                      }
                      className={
                        isFavourite(`colour-${shade.name.toLowerCase().replace(/\s+/g, "-")}`)
                          ? "text-(--cocoa)"
                          : ""
                      }
                    />

                  </button>

                </div>

                <div className="flex justify-between items-center mt-4">

                  <div>
                    <h3 className="font-medium">
                      {shade.name}
                    </h3>

                    <p className="text-xs text-(--mocha) mt-1">
                      {shade.hex}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  />

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      <section className="bg-[#F5F0E8] px-6 md:px-20 py-20">

        <div className="max-w-7xl mx-auto text-center">

          <span className="text-xs tracking-[4px] text-(--mocha)">
            CREATE SOMETHING BEAUTIFUL
          </span>

          <h2 className="text-4xl md:text-5xl font-serif mt-5">
            Colours That Belong Together.
          </h2>

          <p className="text-(--mocha) max-w-xl mx-auto mt-5 leading-7">
            Discover beautiful colour combinations
            that bring harmony and personality to your spaces.
          </p>

         <Link
  to="/inspiration"
  className="mt-8 inline-flex items-center justify-center px-10 py-4 bg-(--cocoa) text-(--ivory) border border-(--cocoa) font-semibold rounded-4xl tracking-wide  hover:bg-(--espresso) transition-all duration-300"
>
  Explore Combinations →
</Link>

        </div>

      </section>

    </div>
  );
}

export default Colors;