
import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import calender from '../../assets/calendar.svg';
import shopping from '../../assets/shopping-bag.svg';
import bolt from '../../assets/bolt.svg';
import arrow from '../../assets/arrow-right.svg';
import yellow_check from '../../assets/yellow_check.svg';


const steps = [
    {
        id: 1,
        titleKey: "step1_title",
        descriptionKey: "step1_desc",
        featureKeys: ["step1_f1", "step1_f2"],
        link: "https://lundary.vercel.app/home/Pickup.mp4",
        icon: calender,
    },
    {
        id: 2,
        titleKey: "step2_title",
        descriptionKey: "step2_desc",
        featureKeys: ["step2_f1", "step2_f2"],
        link: "https://lundary.vercel.app/home/professional_collection.mp4",
        icon: shopping,
    },
    {
        id: 3,
        titleKey: "step3_title",
        descriptionKey: "step3_desc",
        featureKeys: ["step3_f1", "step3_f2"],
        link: "https://lundary.vercel.app/home/ExpertProcessing.mp4",
        icon: bolt,
    },
    {
        id: 4,
        titleKey: "step4_title",
        descriptionKey: "step4_desc",
        featureKeys: ["step4_f1", "step4_f2"],
        link: "https://lundary.vercel.app/home/luxury.jpg",
        icon: arrow,
    },
];


const HowItWorks = () => {
    const {t} = useTranslation('home')

    return (
        <section className="w-full bg-[#F8F5F2] py-20 px-5 md:px-10 lg:px-16">

            {/* SECTION HEADING */}
            <div data-aos="fade-up" className="text-center mb-16">

                <h2 className="text-3xl md:text-4xl font-light text-[#252525]">
                    {t("wash_title")}
                </h2>

                <div className="flex items-center justify-center gap-3 mt-3">

                    <span className="hidden sm:block w-16 h-px bg-[#D4AF37]"></span>

                    <p className="text-[#CBAA35] text-sm md:text-ld font-bold tracking-[2px]">
                        {t("wash_subtitle")}
                    </p>

                    <span className="hidden sm:block w-16 h-px bg-[#D4AF37]"></span>

                </div>

            </div>


            <div className="relative max-w-7xl mx-auto space-y-16 lg:space-y-20">

                <div data-aos="fade-up" className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-[#D4AF37]"></div>

                {steps.map((step, index) => {
                    // checking is reversed so that the element appear alternatively in two orders  
                    const isReverse = index % 2 !== 0;

                    // Check whether the link is a video or not by checking its end points 
                    // that it is ".mp4"
                    const isVideo = step.link.toLowerCase().endsWith(".mp4");

                    return (

                        <div
                            key={step.id}
                            data-aos="fade-up"
                            className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-center"
                        >

                            {/* STEP NUMBER */}
                            <div className="absolute z-20 -top-5 left-4 lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#D4AF37] text-white text-lg font-bold flex items-center justify-center shadow-md">
                                {step.id}
                            </div>


                            <div
                                className={`relative w-full h-[15rem] md:h-[21.25rem] overflow-hidden rounded-xl shadow-xl ${isReverse ? "lg:order-2" : "lg:order-1"
                                    }`}
                            >

                                {/* when we have checked then we start displaying accordingly throught ternary operator */}
                                {
                                    isVideo ? (

                                        <video
                                            src={step.link}
                                            autoPlay
                                            muted
                                            loop
                                            playsInline
                                            preload="metadata"
                                            className="w-full h-full object-cover brightness-90"
                                        />

                                    ) : (

                                        <img
                                            src={step.link}
                                            alt={t(step.titleKey)}
                                            className="w-full h-full object-cover brightness-90 hover:scale-105 transition-transform duration-700"
                                        />

                                    )
                                }

                            </div>

                            <div
                                className={`bg-white rounded-2xl p-7 md:p-10 lg:p-11 shadow-lg hover:shadow-xl transition-shadow duration-300 ${isReverse ? "lg:order-1" : "lg:order-2"
                                    }`}
                            >

                                <div className="flex items-center gap-2 mb-3">

                                    <img
                                        src={step.icon}
                                        alt=""
                                        className="w-[2rem] h-[2rem] object-contain shrink-0"
                                    />

                                    <h3 className="text-xl md:text-2xl font-semibold text-[#222222]">
                                        {t(step.titleKey)}
                                    </h3>

                                </div>


                                {/* DESCRIPTION */}
                                <p className="text-gray-700 text-base md:text-md ">
                                    {t(step.descriptionKey)}
                                </p>


                                {/* DIVIDER */}
                                <div className="w-full h-px bg-gray-200 my-3"></div>


                                {/* FEATURES */}
                                <div className="space-y-2">

                                    {step.featureKeys.map((feature, featureIndex) => (

                                        <div
                                            key={featureIndex}
                                            className="flex items-center gap-2"
                                        >

                                            <img
                                                src={yellow_check}
                                                alt="yellow check"
                                            />

                                            <p className="text-gray-700 text-sm md:text-base">
                                                {t(feature)}
                                            </p>

                                        </div>

                                    ))}

                                </div>

                            </div>

                        </div>

                    );
                })}

            </div>

            <div data-aos="zoom-in" data-aos-duration="600" className="flex justify-center mt-20">

                <Link
                    to="/contact"
                    className="flex items-center gap-2 bg-[#191919] text-white px-6 py-4 rounded-full font-semibold hover:scale-105 transition-all duration-300"
                >
                    {t("wash_button")}

                    <img src={arrow} alt="arrow image" />

                </Link>

            </div>

        </section>
    );
};

export default HowItWorks;
