import React from "react";
import { Link } from "react-router-dom";
import dice from '../assets/dice.svg'
import AkoyaLogo from "../components/common/AkoyaLogo";
import { useTranslation } from "react-i18next";



const coreValues = [
  {
    titleKey: "cv1_title",
    descriptionKey: "cv1_desc",
  },
  {
    titleKey: "cv2_title",
    descriptionKey: "cv2_desc",
  },
  {
    titleKey: "cv3_title",
    descriptionKey: "cv3_desc",
  },
  {
    titleKey: "cv4_title",
    descriptionKey: "cv4_desc",
  },
];

const Vision = () => {

  const { t } = useTranslation('vision');

  return (
    // react fragments so that it can give only one react component when we have to return multiple 
    // react components in a single file 
    <>
      <section className="w-full min-h-screen bg-[#F5F6F8] px-5 py-16 md:px-8 lg:px-10">

        <div data-aos="fade-up" data-aos-duration="800" className="text-center pt-20 mb-14">

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#111827]">
            {t("vision_title")}
          </h1>

          <h2 className="text-lg md:text-xl font-semibold text-[#D4AF37] mt-2">
            {t("vision_subtitle")}
          </h2>

          <p className="text-gray-600 italic text-base md:text-md mt-3">
            {t("vision_paragraph")}
          </p>

          <div className="w-30 h-1 bg-[#D4AF37] mx-auto mt-8"></div>

        </div>


        {/* achieving the struture throght the grid  */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* using the grid of the tailwind which have by default 12 columns but flexible   */}
          <div className="h-full lg:col-span-4 flex flex-col gap-8">

            <div data-aos="fade-right" data-aos-delay="200" className="relative min-h-[28rem] lg:min-h-[51rem] rounded-3xl overflow-hidden shadow-lg">

              <img
                src="https://lundary.vercel.app/terms/ourmission.jpeg"
                alt="Akoya Premium Laundry"
                className="absolute inset-0 w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

              <div className="absolute bottom-0 left-0 p-4 md:p-6 text-white">

                <h2 className="text-xl md:text-2xl font-bold">
                  {t("side_heading")}
                </h2>

                <p className="text-base md:text-md mt-2">
                  {t("side_para")}
                </p>

              </div>

            </div>


            <div data-aos="fade-up" className="bg-[#D4AF37] rounded-2xl p-4 md:p-6 shadow-lg">

              <h2 className="text-lg md:text-xl font-bold text-white mb-3">
                {t("lower_heading")}
              </h2>

              <Link
                to="/contact"
                className="block w-full text-center bg-white text-[#C5A12D] font-bold text-lg py-3 rounded-xl hover:bg-[#111B2D] hover:text-white transition-all duration-300"
              >
                {t("lower_button")}
              </Link>

            </div>

          </div>


          <div className="lg:col-span-8 flex flex-col gap-6">


            <div data-aos="fade-left" className="grid grid-cols-1 md:grid-cols-5 overflow-hidden rounded-3xl shadow-lg">

              <div className="md:col-span-2 bg-[#D4AF37] min-h-[11rem] flex items-center justify-center p-4">

                <h2 className="text-3xl md:text-4xl font-bold text-white text-center">
                  {t("vm1")}<br />{t("vision")}
                </h2>

              </div>

              <div className="md:col-span-3 bg-white flex items-center p-6 md:p-8">

                <p className="text-gray-600 text-md md:text-lg ">
                  {t("vision_para")}
                </p>

              </div>

            </div>


            <div data-aos="fade-left" className="grid grid-cols-1 md:grid-cols-5 overflow-hidden rounded-3xl shadow-lg">


              <div className="md:col-span-3 bg-white flex items-center p-6 md:p-8 order-2 md:order-1">

                <p className="text-gray-600 text-md md:text-lg ">
                  {t("mission_para")}
                </p>

              </div>

              <div className="md:col-span-2 bg-[#111B2D] min-h-[11rem] flex items-center justify-center p-6 order-1 md:order-2">

                <h2 className="text-3xl md:text-4xl font-bold text-white text-center">
                  {t("vm1")}<br />{t("mission")}
                </h2>

              </div>

            </div>

            <div data-aos="fade-left" className="bg-white rounded-3xl shadow-lg p-7 md:p-10 lg:p-12">

              <h2 className="text-2xl md:text-3xl font-bold text-[#111827] text-center mb-12">
                {t("values")}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {coreValues.map((value, index) => (

                  <div
                    key={index}
                    data-aos="fade-right"
                    data-aos-duration="600"
                    className="flex gap-5 p-5 border-l-2 border-[#D4AF37] rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
                  >

                    <img className="h-16 w-16" src={dice} alt="dice image " />

                    <div>

                      <h3 className="text-lg md:text-xl font-bold text-[#111827] mb-3">
                        {t(value.titleKey)}
                      </h3>

                      <p className="text-gray-600  font-semibold text-base md:text-sm leading-6 ">
                        {t(value.descriptionKey)}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

        <AkoyaLogo />

      </section>
    </>
  );
};

export default Vision;

