import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Home } from "lucide-react";
import { Link } from "react-router-dom";

// Resize and compress Unsplash images so phones don't download full-size photos.
const img = (url, width = 1200) =>
  `${url}?auto=format&fit=crop&w=${width}&q=75`;

// Swap this for a fifth photo so the hero doesn't repeat guide 1.
const HERO_IMAGE = "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace";

const guides = [
  {
    category: "Colour guide",
    title: "How to Choose the Perfect Wall Colour",
    description:
      "Understand undertones, lighting and colour combinations before choosing your shade.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace",
  },
  {
    category: "Painting guide",
    title: "A Beginner's Guide to Painting Walls",
    description:
      "Everything you need to know about preparing, priming and painting your walls.",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828",
  },
  {
    category: "Interior ideas",
    title: "Make Small Rooms Feel Bigger",
    description:
      "Colours, finishes and simple tricks that make compact spaces feel open.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
  },
  {
    category: "Wall care",
    title: "Keep Your Walls Looking Beautiful",
    description:
      "Simple maintenance tips to keep your painted walls fresh for longer.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
  },
];

const quickTips = [
  {
    title: "Test before you paint",
    description:
      "Put a sample of your chosen shade on the wall and watch it in different lighting.",
  },
  {
    title: "Understand your lighting",
    description:
      "Natural and artificial light change how a colour looks throughout the day.",
  },
  {
    title: "Prepare your walls",
    description:
      "Clean, smooth and properly primed walls give a more even finish.",
  },
  {
    title: "Choose the right finish",
    description:
      "Consider the room, wall condition and upkeep before picking a finish.",
  },
];

const faqs = [
  {
    question: "How do I choose the right paint colour?",
    answer:
      "Consider your furniture, lighting, room size and overall interior style. Always test a sample before making your final decision.",
  },
  {
    question: "How many coats of paint do walls need?",
    answer:
      "Most projects need two coats for an even finish, although the exact number depends on the surface, the paint and how big the colour change is.",
  },
  {
    question: "Should I use primer before painting?",
    answer:
      "Primer is recommended for new, repaired or porous surfaces and for big colour changes. Follow the paint manufacturer's instructions.",
  },
  {
    question: "How do I maintain painted walls?",
    answer:
      "Use a soft cloth or sponge for routine cleaning. Check the paint's cleaning instructions before using water or cleaning products.",
  },
];

// Shared focus style for every interactive element.
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--espresso)";

function Tips() {
  const reduceMotion = useReducedMotion();

  // Only the hero and the guide cards animate; everything else stays still.
  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : delay },
  });

  return (
    <div className="bg-(--ivory) text-(--espresso)">
      {/* Hero */}
      <section className="relative px-5 pb-16 pt-24 sm:px-8 md:px-16 md:pb-24 md:pt-28">
        <Link
          to="/"
          aria-label="Go to home"
          className={`absolute left-5 top-6 z-10 rounded-full p-2 text-(--mocha) transition-colors hover:bg-(--beige) hover:text-(--espresso) sm:left-8 md:left-16 ${focusRing}`}
        >
          <Home size={21} strokeWidth={1.7} />
        </Link>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.8 }}
          >
            <p className="text-sm tracking-widest text-(--mocha)">
              The Wallstory Journal
            </p>

            <h1 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
              A little inspiration.
              <br />
              A lot of possibilities.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-(--mocha) sm:text-lg">
              Thoughtful guides, practical painting advice and creative ideas
              to help you make every wall tell a beautiful story.
            </p>

            <a
              href="#guides"
              className={`mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-(--cocoa) px-8 py-4 text-(--ivory) transition-colors hover:bg-(--espresso) sm:w-auto ${focusRing}`}
            >
              Explore guides
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 1 }}
            className="aspect-4/3 overflow-hidden rounded-3xl lg:aspect-auto lg:h-137.5"
          >
            <img
              src={img(HERO_IMAGE, 1400)}
              alt="Neutral living room with softly painted walls"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
          </motion.div>
        </div>
      </section>

      {/* Guides */}
      <section id="guides" className="scroll-mt-4 bg-(--beige) px-5 py-16 sm:px-8 md:px-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl">
              Guides &amp; inspiration
            </h2>
            <p className="max-w-md leading-7 text-(--mocha)">
              From your first paint project to your next makeover, find
              guidance for every step.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-14">
            {guides.map((guide, index) => (
              <motion.article
                key={guide.title}
                {...reveal((index % 2) * 0.1)}
                className="group"
              >
                {/* To make a card clickable later, wrap this article's content
                    in <Link to={`/tips/${slug}`}> once those pages exist. */}
                <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
                  <img
                    src={img(guide.image, 900)}
                    alt={guide.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-(--ivory) px-4 py-1.5 text-sm text-(--espresso)">
                    {guide.category}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl md:text-3xl">
                  {guide.title}
                </h3>
                <p className="mt-3 max-w-lg leading-7 text-(--mocha)">
                  {guide.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Quick tips */}
      <section className="px-5 py-16 sm:px-8 md:px-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">
              A few things to know before you paint
            </h2>
            <p className="mt-5 max-w-md leading-7 text-(--mocha)">
              A little preparation makes painting easier and helps you get a
              result you'll enjoy for years.
            </p>
          </div>

          <ul className="lg:col-span-3">
            {quickTips.map((tip) => (
              <li
                key={tip.title}
                className="border-b border-(--taupe) py-6 first:pt-0 lg:first:pt-6"
              >
                <h3 className="font-serif text-xl md:text-2xl">{tip.title}</h3>
                <p className="mt-2 leading-7 text-(--mocha)">{tip.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-(--beige) px-5 py-16 sm:px-8 md:px-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-serif text-3xl sm:text-4xl md:text-5xl">
            Frequently asked questions
          </h2>

          <div className="mt-10 md:mt-12">
            {faqs.map((faq) => (
              <details key={faq.question} className="group border-b border-(--taupe)">
                <summary
                  className={`flex cursor-pointer list-none items-center justify-between gap-5 py-5 [&::-webkit-details-marker]:hidden ${focusRing}`}
                >
                  <span className="font-serif text-lg md:text-2xl">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-2xl text-(--cocoa) transition-transform group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 leading-7 text-(--mocha)">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="bg-(--espresso) px-5 py-20 text-(--ivory) sm:px-8 md:px-16 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-3xl leading-tight sm:text-4xl md:text-6xl">
            Have a vision?
            <br />
            Let's find its colour.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-(--beige)">
            Explore our curated colour collection and find the shades that
            bring your ideas to life.
          </p>

          <Link
            to="/colors"
            className="mt-9 inline-flex w-full items-center justify-center gap-3 rounded-full bg-(--ivory) px-9 py-4 text-(--espresso) transition-colors hover:bg-(--taupe) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ivory) sm:w-auto"
          >
            Explore colours
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Tips;