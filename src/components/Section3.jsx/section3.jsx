import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, MoveHorizontal } from "lucide-react";
import beforeImage from "./before.png";
import afterImage from "./after.png";

const MotionLink = motion.create(Link);

const palette = [
  { name: "Sage", hex: "#A5AD91" },
  { name: "Soft linen", hex: "#D7C8B5" },
  { name: "Warm walnut", hex: "#80634F" },
];

function ButtonLink({ to, variant = "solid", children }) {
  const styles =
    variant === "solid"
      ? "bg-(--cocoa) text-(--ivory) border border-(--cocoa) hover:bg-transparent hover:text-(--cocoa) rounded-4xl"
      : "bg-transparent text-(--cocoa) border border-(--cocoa) hover:bg-(--cocoa) hover:text-(--ivory) rounded-4xl";

  return (
    <MotionLink
      to={to}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex w-full items-center justify-center gap-2  px-8 py-4 font-semibold tracking-wide transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--espresso) sm:w-auto ${styles}`}
    >
      {children}
      <ArrowRight size={18} aria-hidden="true" />
    </MotionLink>
  );
}

function Section3() {
  const reduceMotion = useReducedMotion();
  const [position, setPosition] = useState(50);

  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: {
      duration: reduceMotion ? 0 : 0.7,
      delay: reduceMotion ? 0 : delay,
    },
  });

  return (
    <section className="relative overflow-hidden bg-(--ivory) px-5 py-16 sm:px-8 md:px-16 md:py-24">
      <motion.div {...reveal()} className="mx-auto mb-10 max-w-7xl md:mb-14">
        <p className="mb-4 text-sm tracking-widest text-(--terracotta)">
          The art of transformation
        </p>

        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="font-serif text-3xl leading-tight text-(--espresso) sm:text-4xl md:text-6xl">
            A different shade.
            <br />A different space.
          </h2>

          <p className="max-w-md leading-7 text-(--mocha)">
            Sometimes, all a space needs is a little colour. Discover how the
            right shade can completely transform the feeling of your home.
          </p>
        </div>
      </motion.div>

      <motion.div {...reveal(0.1)} className="mx-auto max-w-5xl">
        <div className="relative aspect-4/3 select-none overflow-hidden rounded-2xl shadow-lg shadow-amber-950/10 md:aspect-16/10">
          <img
            src={afterImage}
            alt="Room after the colour transformation"
            loading="lazy"
            decoding="async"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />

          <img
            src={beforeImage}
            alt="Room before the colour transformation"
            loading="lazy"
            decoding="async"
            draggable={false}
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            className="absolute inset-0 h-full w-full object-cover"
          />

          <span className="absolute left-4 top-4 bg-white/90 px-4 py-1.5 text-sm tracking-wide text-(--espresso)">
            Before
          </span>
          <span className="absolute right-4 top-4 bg-(--espresso) px-4 py-1.5 text-sm tracking-wide text-(--ivory)">
            After
          </span>

          <input
            type="range"
            min="0"
            max="100"
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label="Compare before and after"
            className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
          />

          <div
            aria-hidden="true"
            style={{ left: `${position}%` }}
            className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-md"
          />
          <div
            aria-hidden="true"
            style={{ left: `${position}%` }}
            className="pointer-events-none absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-(--espresso) shadow-lg peer-focus-visible:ring-4 peer-focus-visible:ring-(--espresso)/40"
          >
            <MoveHorizontal size={20} />
          </div>
        </div>

        <p className="mt-4 text-center text-sm text-(--mocha)">
          Drag the slider to compare the original space with the new colour.
        </p>
      </motion.div>

      <motion.div
        {...reveal(0.1)}
        className="mx-auto mt-12 flex max-w-7xl flex-col items-start justify-between gap-6 border-t border-(--taupe) pt-7 sm:flex-row sm:items-center"
      >
        <div>
          <p className="mb-2 text-sm tracking-widest text-(--terracotta)">
            Featured shade
          </p>
          <h3 className="font-serif text-2xl text-(--espresso)">
            Sage Serenity
          </h3>
        </div>

        <div className="flex items-center gap-3">
          {palette.map((shade) => (
            <span
              key={shade.hex}
              role="img"
              aria-label={`${shade.name} ${shade.hex}`}
              title={`${shade.name} ${shade.hex}`}
              className="h-9 w-9 rounded-full border border-(--taupe)"
              style={{ backgroundColor: shade.hex }}
            />
          ))}

          <span className="ml-2 text-sm text-(--mocha)">
            A palette inspired by nature
          </span>
        </div>
      </motion.div>

      <motion.div
        {...reveal(0.1)}
        className="mx-auto mt-10 flex max-w-7xl flex-col gap-4 sm:flex-row"
      >
        <ButtonLink to="/inspiration">Discover more</ButtonLink>
        <ButtonLink to="/products" variant="outline">
          Explore collection
        </ButtonLink>
      </motion.div>
    </section>
  );
}

export default Section3;