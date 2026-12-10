import React, { useState } from 'react'
import { Search, Heart, Menu, X, ArrowUpRight } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";

function Navbar() {
const [isOpen, setIsOpen] = useState(false);
const [searchOpen, setSearchOpen] = useState(false);
const [searchQuery, setSearchQuery] = useState("");

const navigate = useNavigate();

const navLinks = [
{ name: "Color", path: "/colors" },
{ name: "Inspiration", path: "/inspiration" },
{ name: "Products", path: "/products" },
{ name: "Tips & Resources", path: "/tips" },
{ name: "For Professionals", path: "/professionals" }
];

const searchSuggestions = [
{
title: "Living Room Colours",
category: "Colours",
path: "/colors",
keywords: "living room paint shades colour"
},
{
title: "Bedroom Inspiration",
category: "Inspiration",
path: "/inspiration",
keywords: "bedroom interior design ideas"
},
{
title: "Warm Neutral Shades",
category: "Colours",
path: "/colors",
keywords: "warm neutral beige brown"
},
{
title: "Interior Products",
category: "Products",
path: "/products",
keywords: "interior paint products finishes"
},
{
title: "Painting Guides",
category: "Resources",
path: "/tips",
keywords: "painting wall guides tips"
},
{
title: "Professional Resources",
category: "Professionals",
path: "/professionals",
keywords: "professional contractor architect designer"
},
{
title: "Colour Combinations",
category: "Colours",
path: "/colors",
keywords: "colour combinations palettes"
},
{
title: "Interior Ideas",
category: "Inspiration",
path: "/inspiration",
keywords: "interior room ideas home decor"
}
];

const filteredSuggestions = searchSuggestions.filter((item) => {
const query = searchQuery.toLowerCase().trim();
return (
  item.title.toLowerCase().includes(query) ||
  item.category.toLowerCase().includes(query) ||
  item.keywords.toLowerCase().includes(query)
);
});

const handleSearch = (e) => {
e.preventDefault();
if (filteredSuggestions.length > 0) {
  navigate(filteredSuggestions[0].path);
  setSearchQuery("");
  setSearchOpen(false);
}
};

const handleSuggestionClick = () => {
setSearchQuery("");
setSearchOpen(false);
};

const desktopLinkStyle = ({ isActive }) =>
  `p-2 cursor-pointer border-b-2 transition-all duration-300 ${
    isActive
      ? "border-amber-950 font-semibold"
      : "border-transparent hover:border-amber-950"
  }`;

const mobileLinkStyle = ({ isActive }) =>
  `block py-3 border-b transition-all duration-300 ${
    isActive
      ? "border-amber-950 font-semibold"
      : "border-amber-950/10"
  }`;

return (
<nav className="relative z-50 bg-[#F5F0E8] text-amber-950 shadow-sm">
  <div className="flex items-center justify-between px-5 md:px-10 py-4">

    <Link to="/" className="logo">
      <h2 className="text-3xl font-serif tracking-wide">
        WALL<span className="italic">STORY</span>
      </h2>
    </Link>

    <div className="hidden lg:block">
      <ul className="flex items-center gap-5 xl:gap-8">

        {navLinks.map((link) => (
          <li key={link.name}>
            <NavLink
              to={link.path}
              className={desktopLinkStyle}
            >
              {link.name}
            </NavLink>
          </li>
        ))}

      </ul>
    </div>

    <div className="flex items-center gap-5">

      <button
        onClick={() => {
          setSearchOpen(!searchOpen);
          setIsOpen(false);
        }}
        aria-label="Toggle search"
        aria-expanded={searchOpen}
      >
        {searchOpen ? (
          <X
            size={21}
            strokeWidth={1.5}
            className="cursor-pointer hover:scale-110 transition"
          />
        ) : (
          <Search
            size={21}
            strokeWidth={1.5}
            className="cursor-pointer hover:scale-110 transition"
          />
        )}
      </button>

      <Link to="/favourites" aria-label="View favourites">
        <Heart
          size={21}
          strokeWidth={1.5}
          className="cursor-pointer hover:scale-110 transition"
        />
      </Link>

      <Link
        to="/admin/login"
        className="hidden lg:inline-flex items-center text-xs tracking-wider border-l border-amber-950/20 pl-5 hover:text-[#B87961] transition-colors"
      >
        Admin Login
      </Link>

      <button
        onClick={() => {
          setIsOpen(!isOpen);
          setSearchOpen(false);
        }}
        className="lg:hidden ml-2"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X size={25} strokeWidth={1.5} />
        ) : (
          <Menu size={25} strokeWidth={1.5} />
        )}
      </button>

    </div>

  </div>

  {searchOpen && (
    <div className="px-5 md:px-10 pb-6 bg-[#F5F0E8]">

      <div className="max-w-3xl mx-auto">

        <form
          onSubmit={handleSearch}
          className="flex items-center gap-3 border-b border-amber-950 py-3"
        >

          <Search size={21} strokeWidth={1.5} />

          <input
            type="search"
            placeholder="Search colours, inspiration, products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent outline-none text-amber-950 placeholder:text-amber-950/50"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
            >
              <X size={18} />
            </button>
          )}

        </form>

        <div className="mt-6">

          <p className="text-xs tracking-[3px] text-amber-950/60 mb-4">
            {searchQuery ? "SEARCH RESULTS" : "POPULAR SEARCHES"}
          </p>

          {filteredSuggestions.length > 0 ? (

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">

              {filteredSuggestions.map((item) => (
                <Link
                  key={item.title}
                  to={item.path}
                  onClick={handleSuggestionClick}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-[#E4DDD1] transition-all group"
                >

                  <div>
                    <p className="text-sm font-medium">
                      {item.title}
                    </p>

                    <p className="text-xs text-amber-950/50 mt-1">
                      {item.category}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="opacity-50 group-hover:opacity-100 transition"
                  />

                </Link>
              ))}

            </div>

          ) : (

            <p className="text-sm text-amber-950/60 py-4">
              No results found. Try searching for something else.
            </p>

          )}

        </div>

      </div>

    </div>
  )}

  <div
    className={`lg:hidden absolute top-full left-0 w-full bg-[#F5F0E8] shadow-lg overflow-hidden transition-all duration-300 ease-in-out ${
      isOpen ? "max-h-128 opacity-100" : "max-h-0 opacity-0"
    }`}
  >

    <ul className="flex flex-col px-7 py-3">

      {navLinks.map((link) => (
        <li key={link.path}>
          <NavLink
            to={link.path}
            onClick={() => setIsOpen(false)}
            className={mobileLinkStyle}
          >
            {link.name}
          </NavLink>
        </li>
      ))}

      <li>
        <Link
          to="/admin/login"
          onClick={() => setIsOpen(false)}
          className="block py-3 text-sm font-medium text-amber-950 hover:text-[#B87961] transition-colors"
        >
          Admin Login →
        </Link>
      </li>

    </ul>

  </div>

</nav>
);
}

export default Navbar;