import React from "react";
import shield_half from '../assets/shield_half.svg';
import user_check from '../assets/user_check.svg';
import clock from '../assets/clock.svg';
import Shirt from '../assets/Shirt.svg';
import Package_box from '../assets/Package_box.svg';
import spary from '../assets/spary.svg';
import lotion from '../assets/lotion.svg';
import whatsapp_a from '../assets/whatsapp_a.svg';
import robot from '../assets/robot.svg';
import gift from '../assets/gift.svg';
import Box from '../assets/Box.svg';
import AboutHero from '../components/about/AboutHero'
import AkoyaLogo from "../components/common/AkoyaLogo";
import { useTranslation } from "react-i18next";




const About = () => {
  const {t} = useTranslation('about') ;

  // usoing arrays of the object tto dynamically use the data
  // 1. Features
  const features = [
    {
      icon: shield_half,
      titleKey: "feat1_title",
      descriptionKey: "feat1_desc",
    },
    {
      icon: user_check,
      titleKey: "feat2_title",
      descriptionKey: "feat2_desc",
    },
    {
      icon: clock,
      titleKey: "feat3_title",
      descriptionKey: "feat3_desc",
    },
  ];

  // 2. Services (Steps)
  const services = [
    { icon: Shirt, titleKey: "step1_title", descriptionKey: "step1_desc" },
    { icon: Package_box, titleKey: "step2_title", descriptionKey: "step2_desc" },
    { icon: spary, titleKey: "step3_title", descriptionKey: "step3_desc" },
    { icon: lotion, titleKey: "step4_title", descriptionKey: "step4_desc" },
    { icon: Box, titleKey: "step5_title", descriptionKey: "step5_desc" },
    { icon: gift, titleKey: "step6_title", descriptionKey: "step6_desc" },
    { icon: whatsapp_a, titleKey: "step7_title", descriptionKey: "step7_desc" },
    { icon: robot, titleKey: "step8_title", descriptionKey: "step8_desc" },
  ];

  // 3. Specialists
  const specialists = [
    {
      image: "https://images.pexels.com/photos/769772/pexels-photo-769772.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      nameKey: "sp1_name",
      positionKey: "sp1_pos",
      descriptionKey: "sp1_desc",
    },
    {
      image: "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      nameKey: "sp2_name",
      positionKey: "sp2_pos",
      descriptionKey: "sp2_desc",
    },
    {
      image: "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      nameKey: "sp3_name",
      positionKey: "sp3_pos",
      descriptionKey: "sp3_desc",
    },
  ];


  return (

    <div className="w-full">

      {/* hero sevtion of the about page  */}
      <AboutHero />

      <section className="max-w-6xl mx-auto min-h-[70vh] mb-10 bg-white py-14 px-6">

        <h2 className="text-3xl md:text-4xl text-center font-light mb-20">
          {t("choose_title1")}{" "}
          <span className="text-[#D9AF2E]">{t("choose_title2")}</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-duration="500"
                className=" bg-[#F8F5F2] rounded-2xl p-8 text-center min-h-[16rem] flex flex-col items-center justify-center"
              >

                <img src={Icon} className="h-14" alt={t(feature.titleKey)} />

                <h3 className="text-xl font-medium mb-4 mt-4">
                  {t(feature.titleKey)}
                </h3>

                <p className="text-md leading-6">
                  {t(feature.descriptionKey)}
                </p>

              </div>
            );
          })}

        </div>
      </section>

      {/*  enrolling the section into the div to assign it to the full available widt and for 
      saperate background */}
      <div className=" w-full bg-[#F8F5F2]">

        <section className=" max-w-6xl mx-auto  py-20 px-6">

          <h2 className="text-3xl md:text-4xl text-center font-light mb-14">
            {t("service_title")}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={index}
                  data-aos="fade-up"
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
                >

                  <img src={Icon} className="h-8" alt={t(service.titleKey)} />

                  <h3 className="text-lg text-center font-semibold mb-4">
                    {t(service.titleKey)}
                  </h3>

                  <p className="text-md text-gray-700 leading-5">
                    {t(service.descriptionKey)}
                  </p>

                </div>
              );
            })}

          </div>
        </section>
      </div>

      <section className="max-w-6xl mx-auto min-h-[95vh] bg-white py-14 px-6">

        <h2 className="text-3xl md:text-4xl text-center font-light">
          {t("person_title")}
        </h2>

        <div className="w-32 h-[1.5px] bg-[#D9AF2E] mx-auto mt-6 mb-8"></div>

        <p className="text-center text-md md:text-lg text-gray-700 max-w-4xl mx-auto mb-16">
          {t("person_subtitle")}
        </p>

        <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

          {specialists.map((person, index) => (

            <div
              key={index}
              data-aos="fade-up"
              data-aos-duration="500"
              className="bg-[#F8F5F2] rounded-2xl p-8 text-center"
            >

              <img
                src={person.image}
                alt={t(person.nameKey)}
                className="w-33 h-33 object-cover rounded-full border-[4px] border-[#D9AF2E] mx-auto mb-8"
              />

              <h3 className="text-xl font-semibold mb-2">
                {t(person.nameKey)}
              </h3>

              <p className="text-ld text-[#C9A832] mb-2">
                {t(person.positionKey)}
              </p>

              <p className="text-md text-gray-700">
                {t(person.descriptionKey)}
              </p>

            </div>

          ))}

        </div>
      </section>

      <AkoyaLogo />


    </div>
  );
};

export default About;


