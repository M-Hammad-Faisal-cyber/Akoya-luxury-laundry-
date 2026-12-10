import React from "react"
import '../../App.css'
import { useTranslation } from "react-i18next";

const AboutHero = () => {
  const {t} = useTranslation('about')
  return (
    <section className="w-full h-[90vh] bg-gradient-to-r from-[#555555] via-[#999999] to-[#e5e5e5] flex items-center justify-center text-center px-6">

      <div className="about_hero_content">

        <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-light mb-8">
          {t('slider_title')}
        </h1>

        <div className="flex items-center justify-center gap-3 mb-12">

          <span className="w-16 h-[2px] bg-[#D9AF2E]"></span>

          <p className="text-[#D9AF2E] text-lg md:text-xl tracking-widest">
           {t('slider_subtitle')}
          </p>

          <span className="w-16 h-[2px] bg-[#D9AF2E]"></span>

        </div>

        <button className="bg-[#D9AF2E] hover:bg-[#c49c25] transition duration-300 text-black text-lg md:text-xl font-medium px-10 py-3 rounded-full">
          {t('slider_button')}
        </button>

      </div>

    </section>
  );
};

export default AboutHero;