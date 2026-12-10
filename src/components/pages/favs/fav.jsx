import React from "react";
import { Link } from "react-router-dom";
import { Heart, Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import { useFavourites } from "../../../context/favcontext";

const Favourites = () => {
  const { favourites, toggleFavourite } = useFavourites();

  return (
    <main className="min-h-screen bg-(--ivory) px-5 md:px-12 py-16">

      <div className="max-w-7xl mx-auto">

        <div className="mb-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-(--mocha) hover:text-(--cocoa) transition mb-8"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <p className="uppercase tracking-[0.3em] text-sm text-(--terracotta) mb-3">
            Your Personal Collection
          </p>

          <h1 className="text-4xl md:text-6xl font-serif text-(--espresso)">
            Your Favourites
          </h1>

          <p className="text-(--mocha) mt-4">
            All the colours and products you've fallen in love with.
          </p>
        </div>

        {favourites.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-24 border border-(--taupe) rounded-2xl">

            <Heart size={45} strokeWidth={1} className="text-(--terracotta) mb-5" />

            <h2 className="text-2xl md:text-3xl font-serif text-(--espresso)">
              Nothing saved just yet
            </h2>

            <p className="text-(--mocha) mt-3 max-w-md">
              Explore our collection and save the colours and products you love.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Link
                to="/colors"
                className="bg-(--espresso) text-(--ivory) px-7 py-3 rounded-full hover:bg-(--cocoa) transition"
              >
                Explore Colours
              </Link>

              <Link
                to="/products"
                className="border border-(--espresso) text-(--espresso) px-7 py-3 rounded-full hover:bg-(--espresso) hover:text-(--ivory) transition"
              >
                Explore Products
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between border-b border-(--taupe) pb-5 mb-8">
              <p className="text-(--mocha)">
                {favourites.length} {favourites.length === 1 ? "Item" : "Items"} Saved
              </p>

              <ShoppingBag size={21} className="text-(--mocha)" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

              {favourites.map((item) => (
                <div
                  key={item.id}
                  className="group bg-(--beige) rounded-xl overflow-hidden"
                >
                  <div className="relative aspect-4/5 overflow-hidden">

                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title || item.name || "Favourite"}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    ) : (
                      <div
                        className="w-full h-full"
                        style={{ backgroundColor: item.hex || "#C8BBAA" }}
                      />
                    )}

                    <button
                      onClick={() => toggleFavourite(item)}
                      aria-label="Remove from favourites"
                      className="absolute top-4 right-4 bg-(--ivory) p-3 rounded-full shadow-md hover:bg-(--dusty-rose) transition"
                    >
                      <Trash2 size={18} className="text-(--espresso)" />
                    </button>
                  </div>

                  <div className="p-5">
                    <p className="text-xs uppercase tracking-widest text-(--terracotta) mb-2">
                      {item.category || item.type || "Saved Item"}
                    </p>

                    <h3 className="text-xl font-serif text-(--espresso)">
                      {item.title || item.name || "Untitled"}
                    </h3>

                    {item.description && (
                      <p className="text-sm text-(--mocha) mt-2">
                        {item.description}
                      </p>
                    )}

                    {item.price && (
                      <p className="text-(--cocoa) mt-3 font-medium">
                        ₹{item.price}
                      </p>
                    )}
                  </div>
                </div>
              ))}

            </div>
          </>
        )}

      </div>
    </main>
  );
};

export default Favourites;