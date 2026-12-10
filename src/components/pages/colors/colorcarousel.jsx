import React, { useState, useEffect } from "react";
import image1 from "./image1.png"
import image2 from "./image2.png"
import image3 from "./image3.png"
import image4 from "./image4.png"



const images = [
  image1,
  image2,
  image3,
  image4
];

const ColorCarousel = () => {

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className=" p-8">

     <div className="relative w-full h-87.5 md:h-120 overflow-hidden rounded-3xl">

        {images.map((image, index) => (
          <img
            key={image}
            src={image}
            alt={`Bedroom inspiration ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
    current === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

      </div>

    </div>
  );
};

export default ColorCarousel;