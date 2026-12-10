import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";

const moods = [
  {
    name: "Minimal & Calm",
    description: "Less clutter, more breathing space.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"
  },
  {
    name: "Warm & Earthy",
    description: "Natural textures and comforting tones.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace"
  },
  {
    name: "Modern Luxury",
    description: "Elegant spaces with timeless details.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
  },
  {
    name: "Soft & Romantic",
    description: "Gentle colours and beautiful details.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6"
  }
];

const rooms = [
  {
    name: "Living Room",
    subtitle: "Spaces made for living.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0"
  },
  {
    name: "Bedroom",
    subtitle: "Your personal sanctuary.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace"
  },
  {
    name: "Kitchen",
    subtitle: "Where warmth meets functionality.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d"
  },
  {
    name: "Dining Room",
    subtitle: "Made for moments together.",
    image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87"
  }
];

const palettes = [
  {
    name: "Earthy Escape",
    colours: ["#B87961", "#C8BBAA", "#795548", "#E4DDD1"]
  },
  {
    name: "Quiet Luxury",
    colours: ["#F5F0E8", "#C8BBAA", "#9BA58B", "#3B2418"]
  },
  {
    name: "Soft Romance",
    colours: ["#C9A69A", "#E8C5C0", "#F5F0E8", "#AA777D"]
  }
];

function Inspiration() {
  const navigate = useNavigate();

  return (
    <div className="bg-(--ivory) text-(--espresso)">

      <section className="relative px-6 md:px-16 py-16">

        <button
          onClick={() => navigate("/")}
          aria-label="Go to Home"
          className="absolute top-6 left-6 md:left-16 z-10 p-2 rounded-full text-(--mocha) hover:bg-(--beige) hover:text-(--espresso) transition-all duration-300"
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
              THE WORLD OF WALLSTORY
            </span>

            <h1 className="text-5xl md:text-7xl font-serif mt-6 leading-tight">
              Spaces That
              <br />
              Tell Your Story.
            </h1>

            <p className="text-(--mocha) mt-6 max-w-lg leading-8">
              Discover beautiful interiors, thoughtful colour
              combinations and little details that turn a house
              into a feeling called home.
            </p>

            <button
              onClick={() =>
                document.getElementById("moods")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-8 px-8 py-3 rounded-full bg-(--cocoa) text-(--ivory) hover:bg-(--espresso) transition-all"
            >
              Explore Inspiration →
            </button>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="h-87.5 md:h-130 overflow-hidden rounded-3xl"
          >

            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
              alt="Elegant interior inspiration"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />

          </motion.div>

        </div>

      </section>

      <section id="moods" className="px-6 md:px-16 py-20 bg-(--beige)">

        <div className="max-w-7xl mx-auto">

          <span className="text-xs tracking-[4px] text-(--mocha)">
            DISCOVER YOUR AESTHETIC
          </span>

          <h2 className="text-4xl md:text-5xl font-serif mt-4">
            What Feels Like You?
          </h2>

          <p className="text-(--mocha) mt-4 max-w-xl leading-7">
            Every space has a personality. Find the style that
            reflects yours.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">

            {moods.map((mood, index) => (

              <motion.div
                key={mood.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
              >

                <div className="h-87.5 overflow-hidden rounded-2xl">

                  <img
                    src={mood.image}
                    alt={mood.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                </div>

                <h3 className="font-serif text-2xl mt-5">
                  {mood.name}
                </h3>

                <p className="text-sm text-(--mocha) mt-2">
                  {mood.description}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      <section className="px-6 md:px-16 py-20">

        <div className="max-w-7xl mx-auto">

          <span className="text-xs tracking-[4px] text-(--mocha)">
            IDEAS FOR EVERY CORNER
          </span>

          <h2 className="text-4xl md:text-5xl font-serif mt-4">
            Inspiration by Space.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">

            {rooms.map((room, index) => (

              <motion.div
                key={room.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="group cursor-pointer"
              >

                <div className="relative h-75 md:h-100 overflow-hidden rounded-2xl">

                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />

                  <div className="absolute bottom-8 left-8 text-white">

                    <h3 className="font-serif text-3xl">
                      {room.name}
                    </h3>

                    <p className="text-sm mt-2 text-white/80">
                      {room.subtitle}
                    </p>

                  </div>

                  <ArrowUpRight
                    className="absolute bottom-8 right-8 text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      <section className="px-6 md:px-16 py-20 bg-(--beige)">

        <div className="max-w-7xl mx-auto">

          <div className="text-center">

            <span className="text-xs tracking-[4px] text-(--mocha)">
              COLOURS THAT INSPIRE
            </span>

            <h2 className="text-4xl md:text-5xl font-serif mt-4">
              The Art of Pairing.
            </h2>

            <p className="text-(--mocha) mt-4">
              Beautiful shades, thoughtfully brought together.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">

            {palettes.map((palette) => (

              <div
                key={palette.name}
                className="bg-(--ivory) p-6 rounded-2xl"
              >

                <div className="flex h-48 overflow-hidden rounded-xl">

                  {palette.colours.map((colour) => (

                    <div
                      key={colour}
                      style={{ backgroundColor: colour }}
                      className="flex-1"
                    />

                  ))}

                </div>

                <h3 className="font-serif text-2xl mt-6">
                  {palette.name}
                </h3>

                <p className="text-xs text-(--mocha) mt-3 tracking-wider">
                  {palette.colours.join("  •  ")}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      <section className="px-6 md:px-16 py-24 text-center">

        <span className="text-xs tracking-[4px] text-(--mocha)">
          YOUR SPACE, YOUR STORY
        </span>

        <h2 className="font-serif text-4xl md:text-6xl mt-6 leading-tight">
          Ready to Find Your
          <br />
          Perfect Colour?
        </h2>

        <p className="text-(--mocha) mt-6 max-w-lg mx-auto leading-7">
          Let your imagination take the lead. Explore our
          collection of beautiful shades and create something
          that feels entirely yours.
        </p>

        <a
          href="/colors"
          className="inline-block mt-8 px-9 py-4 rounded-full bg-(--cocoa) text-(--ivory) hover:bg-(--espresso) transition-all"
        >
          Explore Colours →
        </a>

      </section>

    </div>
  );
}

export default Inspiration;