
import React, { useState, useEffect } from "react";

const Hero = ({
  slides = [],
  interval = 5000,
  height = "h-[650px]",
}) => {

  const [currentSlide, setCurrentSlide] = useState(0);

  // Automatically change slides
  useEffect(() => {

    if (slides.length <= 1) return;

    const sliderInterval = setInterval(() => {

      setCurrentSlide((prev) => (prev + 1) % slides.length);

    }, interval);

    return () => clearInterval(sliderInterval);

  }, [slides.length, interval]);


  // Handle empty slides
  if (!slides.length) return null;

  const activeSlide = slides[currentSlide];
  console.log("Current Slide:", currentSlide);
  console.log("Active Image:", activeSlide.image);



  return (
    <section className={`relative w-full ${height} overflow-hidden bg-white`}>

      {/* Background Image */}
      <img
        key={currentSlide}
        src={activeSlide.image}
        alt={activeSlide.title}
        className="hero_slide"
      />


      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-black/50 z-[1]" />


      {/* Hero Content */}

      <div className="absolute inset-0 z-[2] flex flex-col items-center justify-center text-center px-5">


        <div className="about_hero_content">
          <div key={currentSlide} className="hero_content max-w-5xl">

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white mb-6">
              {activeSlide.title}
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-[#D9AD27] ">
              {activeSlide.subtitle}
            </p>

            {activeSlide.description && (

              <p className="text-white/90 text-base md:text-lg mt-5">
                {activeSlide.description}
              </p>

            )}

            <div className="w-40 h-[1px] bg-[#D9AD27] mx-auto mt-10" />

          </div>
        </div>

      </div>


      {/* Slider Navigation Dots */}

      {slides.length > 1 && (

        <div className="absolute bottom-10 left-0 right-0 z-[3] flex justify-center items-center gap-3">

          {slides.map((_, index) => (

            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={currentSlide === index ? "true" : undefined}
              className={`rounded-full transition-all duration-300 ${currentSlide === index
                ? "w-5 h-5 bg-[#D9AD27]"
                : "w-4 h-4 bg-white/70 hover:bg-white"
                }`}
            />

          ))}

        </div>

      )}

    </section>
  );
};

export default Hero;
