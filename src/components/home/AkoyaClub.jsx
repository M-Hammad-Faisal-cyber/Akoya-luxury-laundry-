import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import yellow_check from '../../assets/yellow_check.svg';
import yellow_plus from '../../assets/yellow_plus.svg';
import info_circle from '../../assets/info-circle.svg';
import black_sparkles from '../../assets/black_sparkles.svg';


const clubBenefits = [
    "club_b1",
    "club_b2",
    "club_b3",
    "club_b4",
    "club_b5",
    "club_b6",
  ];

const AkoyaClub = () => {
    const{t} = useTranslation('home')
    return (
        <section className="w-full bg-[#1B1B1B]">
            <section className=" max-w-6xl  mx-auto  text-white pt-26 py-14 px-4 md:px-8 lg:px-12">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    <div className="relative">

                        <img
                            data-aos="fade-right"
                            src="https://lundary.vercel.app/home/aquaClub.jpg"
                            alt="Akoya Club luxury garment collection"
                            className="w-full h-[25rem] md:h-[34.375rem] object-cover rounded-2xl brightness-90 shadow-2xl"
                        />

                        <div data-aos="zoom-in" data-aos-delay="700" className="absolute -top-6 right-4 md:right-0 lg:-right-6 flex items-center gap-2 bg-[#D4AF37] text-[#171717] px-6 py-3 rounded-full shadow-lg">

                            <img src={black_sparkles} alt=" black_sparkles" />

                            <span className="font-bold  md:text-md">
                                {t("club_img_bage")}
                            </span>

                        </div>

                    </div>

                    <div data-aos="fade-left"
                        className="py-5">


                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-[#D4AF37]">
                            {t("club_title")}
                        </h2>

                        <p className="text-gray-300 text-md md:text-lg font-semibold tracking-[2px] mt-3">
                            {t("club_subtitle")}
                        </p>

                        <div className="w-26 h-[2px] bg-[#D4AF37] mt-4 mb-4"></div>


                        <p className="text-gray-300  md:text-md leading-6 mb-6">
                           {t("club_paragraph")}
                        </p>

                        <div className="space-y-4 mb-12">

                            {clubBenefits.map((benefit, index) => (

                                <div
                                    data-aos="fade-left"
                                    data-aos-delay="400"
                                    key={index}
                                    className="flex items-center gap-3"
                                >

                                    <img src={yellow_check} alt="thicks" />

                                    <p className="text-gray-200 text-base md:text-md">
                                        {t(benefit)}
                                    </p>

                                </div>

                            ))}

                        </div>

                        <div className="flex flex-col sm:flex-row gap-5">

                            <Link
                                to="/contact"
                                className="flex items-center justify-center gap-3 border-2 border-[#D4AF37] text-[#D4AF37] px-4 py-3 rounded-full font-semibold hover:bg-[#D4AF37] hover:text-[#171717] transition-all duration-300"
                            >
                                {t("club_button1")}

                                <img src={yellow_plus} alt="pus image" />

                            </Link>

                            <Link
                                to="/contact"
                                className="flex items-center justify-center gap3 bg-[#D4AF37] text-[#171717] px-5 py-3 rounded-full font-semibold hover:bg-white transition-all duration-300"
                            >
                                {t("club_button2")}                                

                                <img src={info_circle} alt="info svg" />
                            </Link>

                        </div>

                    </div>

                </div>

            </section>
            <div className="max-w-full  h-px bg-[#fcfcfb] mt-4"></div>
            <div className="max-w-full  h-px bg-[#D4AF37] mt-1"></div>

        </section>
    );
};

export default AkoyaClub;