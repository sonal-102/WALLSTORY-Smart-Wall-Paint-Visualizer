import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
} from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";

function Footer() {
  const exploreLinks = [
    { name: "Colours", path: "/colors" },
    { name: "Inspiration", path: "/inspiration" },
    { name: "Products", path: "/products" },
    { name: "Colour Visualizer", path: "/visualizer" },
  ];

  const discoverLinks = [
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
    { name: "FAQs", path: "/faqs" },
    { name: "Tips & Resources", path: "/tips" },
    { name: "For Professionals", path: "/professionals" },
  ];

  const socialLinks = [
    { Icon: FaInstagram, url: "#" },
    { Icon: FaFacebookF, url: "#" },
    { Icon: FaPinterestP, url: "#" },
  ];

  return (
    <footer className="bg-(--beige) text-(--espresso) pt-16 px-6">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">

          <div>
            <Link to="/">
              <h2 className="text-3xl font-serif tracking-wide mb-5">
                WALL<span className="italic">STORY</span>
              </h2>
            </Link>

            <p className="text-sm leading-7 text-(--mocha) max-w-xs">
              Every wall has a story to tell.
              Discover colours, create moods and
              transform your spaces into something beautiful.
            </p>

            <div className="flex items-center gap-5 mt-7">

              {socialLinks.map(({ Icon, url }, index) => (
                <motion.a
                  href={url}
                  key={index}
                  whileHover={{ y: -4, scale: 1.15 }}
                  transition={{ duration: 0.2 }}
                  className="cursor-pointer text-(--espresso) hover:text-(--mocha)"
                >
                  <Icon size={20} />
                </motion.a>
              ))}

            </div>
          </div>

          <div>
            <h3 className="text-sm tracking-[3px] font-semibold mb-6">
              EXPLORE
            </h3>

            <ul className="space-y-4 text-sm text-(--mocha)">

              {exploreLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="inline-block hover:text-(--espresso) hover:translate-x-1 transition-all duration-300"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}

            </ul>
          </div>

          <div>
            <h3 className="text-sm tracking-[3px] font-semibold mb-6">
              DISCOVER
            </h3>

            <ul className="space-y-4 text-sm text-(--mocha)">

              {discoverLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="inline-block hover:text-(--espresso) hover:translate-x-1 transition-all duration-300"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}

            </ul>
          </div>

          <div>
            <h3 className="text-sm tracking-[3px] font-semibold mb-6">
              STAY INSPIRED
            </h3>

            <p className="text-sm text-(--mocha) leading-7 mb-5">
              A little colour inspiration, straight to your inbox.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Newsletter subscription requires a backend service.");
              }}
              className="flex border-b border-(--mocha) pb-3"
            >

              <input
                type="email"
                placeholder="Your email address"
                required
                className="bg-transparent outline-none w-full text-sm placeholder:text-(--mocha)"
              />

              <button
                type="submit"
                className="hover:translate-x-1 transition-transform"
              >
                <ArrowUpRight size={20} />
              </button>

            </form>
          </div>

        </div>

        <div className="border-t border-(--mocha) pt-8 pb-5">

          <Link to="/">
            <h1 className="text-[12vw] md:text-[10vw] leading-none font-serif text-center tracking-tight opacity-80">
              WALLSTORY
            </h1>
          </Link>

        </div>

        <div className="border-t border-(--mocha) py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-(--mocha)">

          <p>© 2026 WallStory. All rights reserved.</p>

          <div className="flex gap-6">
            <Link
              to="/privacy-policy"
              className="hover:text-(--espresso)"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="hover:text-(--espresso)"
            >
              Terms & Conditions
            </Link>
          </div>

        </div>

      </motion.div>

    </footer>
  );
}

export default Footer;