
import React from "react";
// install the slider into the project so that use it not to build the entire slider from scratch 

import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import {
    Pagination,
    Autoplay,
    EffectFade,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

// Images
import slide1 from "../../assets/animation_imges/eco_service_img1.jpg";
import slide2 from "../../assets/animation_imges/Collection_service_img2.jpg";
import slide3 from "../../assets/animation_imges/expert_service_img3.jpg";

const slides = [
    {
        id: 1,
        image: slide1,
        titleKey: "slider1_title",
        subtitleKey: "slider1_subtitle",
        buttonKey: "slider1_btn",
    },
    {
        id: 2,
        image: slide2,
        titleKey: "slider2_title",
        subtitleKey: "slider2_subtitle",
        buttonKey: "slider2_btn",
    },
    {
        id: 3,
        image: slide3,
        titleKey: "slider3_title",
        subtitleKey: "slider3_subtitle",
        buttonKey: "slider3_btn",
    },
];

const ServiceHeroSlider = () => {
    const{t} = useTranslation('services') ;
    return (
        <section className="w-full">
            <Swiper
                modules={[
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
                pagination={{
                    clickable: true,
                }}
                className="service-swiper"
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
                            <div className="absolute inset-0 z-10 flex justify-center items-center">
                                <div className="mx-auto w-[90%] text-center  ">

                                    <h1 data-aos="fade-up" data-aos-delay="200" className=" mx-auto max-w-4xl text-3xl  md:text-5xl text-white">
                                        {t(slide.titleKey)}
                                    </h1>

                                    <div className="mt-5 flex flex-wrap items-center justify-center gap-4">

                                        <span className="h-[2px] w-12 bg-[#D9AF2E]"></span>

                                        <p
                                            data-aos="fade-up"
                                            data-aos-delay="300"
                                            className="text-lg tracking-wider text-[#D9AF2E] md:text-2xl"
                                        >
                                            {t(slide.subtitleKey)}
                                        </p>

                                        <span className="h-[2px] w-12 bg-[#D9AF2E]"></span>

                                    </div>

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

export default ServiceHeroSlider;
