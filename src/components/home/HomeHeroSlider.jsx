
import React from "react";
// install the slider into the project so that use it not to build the entire slider from scratch 


import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Autoplay,
  EffectFade,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

// Images
import slide1 from "../../assets/animation_imges/platinumCare_slide1.jpg";
import slide2 from "../../assets/animation_imges/eco_slide2.jpg";
import slide3 from "../../assets/animation_imges/pressing_slide3.jpg";
import { useTranslation } from "react-i18next";

const slides = [
  {
      id: 1,
      image: slide1,
      titleKey: "slide1_title",
      subtitleKey: "slide1_subtitle",
      buttonKey: "slide1_btn",
    },
    {
      id: 2,
      image: slide2,
      titleKey: "slide2_title",
      subtitleKey: "slide2_subtitle",
      buttonKey: "slide2_btn",
    },
    {
      id: 3,
      image: slide3,
      titleKey: "slide3_title",
      subtitleKey: "slide3_subtitle",
      buttonKey: "slide3_btn",
    },
];

const HomeHeroSlider = () => {
  const {t} = useTranslation('home') ;

  return (
    <section className="w-full">
      <Swiper
        modules={[
          Navigation,
          Pagination,
          Autoplay,
          EffectFade,
        ]}
        slidesPerView={1}
        loop={true}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1000}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        navigation={true}
        pagination={{
          clickable: true,
        }}
        className="hero-swiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-[85vh] min-h-[500px] w-full">

              {/* Background Image */}
              <img
                src={slide.image}
                alt={t(slide.titleKey)}
                className="absolute inset-0 h-full w-full object-cover"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/45"></div>

              {/* Slide Content */}
              <div className="absolute inset-0 z-10 flex items-center">
                <div className="mx-auto w-[85%]">

                  <h1  data-aos="fade-up" data-aos-delay="200" className="max-w-4xl text-3xl md:text-5xl text-white">
                    {t(slide.titleKey)}
                  </h1>

                  <p  data-aos="fade-up" data-aos-delay="300" className="mt-5 text-lg md:text-2xl text-[#D9AF2E]">
                    {t(slide.subtitleKey)}
                  </p>

                  <button data-aos="fade-up" data-aos-delay="400" className="mt-8 rounded-full bg-[#D9AF2E] px-6 py-4 text-md font-semibold text-black transition-all duration-300 hover:bg-[#c49c25]">
                    {t(slide.buttonKey)}
                  </button>

                </div>
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default HomeHeroSlider;
