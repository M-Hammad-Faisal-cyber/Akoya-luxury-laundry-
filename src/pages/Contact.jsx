import React, { useState } from "react";
import Hero from "../components/Hero";
import yellow_location from '../assets/yellow_location.svg';
import yellow_envelope from '../assets/yellow_envelope.svg';
import yelow_phone from '../assets/yellow_phone.svg';
import instagram from '../assets/instagram.svg';
import Xthread from '../assets/Xthread.svg';
import whatsapp from '../assets/whatsapp.svg';
import animation_img_1 from '../assets/animation_imges/animation_img_1.jpg';
import animation_img_2 from '../assets/animation_imges/animation_img_2.jpg';
import animation_img_3 from '../assets/animation_imges/animation_img_3.jpg'
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AkoyaLogo from "../components/common/AkoyaLogo";



const Contact = () => {
  const { t } = useTranslation('contact')

  const contactSlides = [
    {
      image: animation_img_1,
      title: t("slide1_title"),       
      subtitle: t("slide1_subtitle"),
    },
    {
      image: animation_img_2,
      title: t("slide2_title"),
      subtitle: t("slide2_subtitle"),
    },
    {
      image: animation_img_3,
      title: t("slide3_title"),
      subtitle: t("slide3_subtitle"),
    },
  ];

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem("contactData", JSON.stringify(formData))

    const storedData = JSON.parse(localStorage.getItem("contactData"));

    console.log(storedData);

    alert("Thank you! Your message has been submitted.");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    // the fragment <></>is used so to  return the single 
    <>
      <Hero
        slides={contactSlides}
        interval={5000}
        height="h-[650px]"
      />
      <div className="w-full bg-[#F8F5F2]">
        <section className=" w-full max-w-6xl mx-auto bg-[#F8F5F2] py-20 px-10 md:px-10">

          <div data-aos="fade-up" className="text-center mb-20">

            <h1 className="text-xl md:text-3xl font-light text-[#202020]">
              {t("contact_title")}
            </h1>

            <div className="flex items-center justify-center gap-5 mt-5">

              <span className="w-16 h-[2px] bg-[#D9AD27]"></span>

              <h2 className="text-md md:text-lg font-semibold tracking-[2px] text-[#D9AD27]">
                {t("contact_subtitle")}
              </h2>

              <span className="w-16 h-[2px] bg-[#D9AD27]"></span>

            </div>

          </div>


          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

            <div data-aos="fade-right" className="flex flex-col gap-6">

              <div data-aos="fade-up" className="space-y-3">

                <h2 className="text-xl font-semibold text-[#202020]">
                  {t("reach_title")}
                </h2>

                <p className="text-md leading-6 text-gray-700">
                  {t("reach_para")}
                </p>

              </div>

              <div data-aos="fade-up" className="flex items-center gap-5">

                <div className="w-12 h-12 shrink-0 rounded-xl bg-[#F3ECDD] flex items-center justify-center">

                  <img src={yellow_location} alt="location" />

                </div>

                <div>
                  <h3 className="text-lg font-semibold text-[#202020]">
                    {t("location")}
                  </h3>

                  <p className="text-md text-gray-700 mt-1">
                   {t("location_para")}
                  </p>
                </div>

              </div>


              {/* Phone */}

              <div data-aos="fade-up" className="flex items-center gap-5">

                <div className="w-12 h-12 shrink-0 rounded-xl bg-[#F3ECDD] flex items-center justify-center">

                  <img src={yelow_phone} alt="phone" />

                </div>

                <div>
                  <h3 className="text-lg font-semibold text-[#202020]">
                    {t("phone")}
                  </h3>

                  <NavLink
                    to=" "
                    className="text-md text-gray-700 mt-1 block hover:text-[#D9AD27] transition"
                  >
                    +974 1234 5678
                  </NavLink>
                </div>

              </div>


              {/* Email */}

              <div className="flex items-center gap-5">

                <div className="w-12 h-12 shrink-0 rounded-xl bg-[#F3ECDD] flex items-center justify-center">

                  <img src={yellow_envelope} alt="envelope" />

                </div>

                <div>
                  <h3 className="text-lg font-semibold text-[#202020]">
                    {t("email")}
                  </h3>

                  <NavLink
                    to=" "
                    className="text-md text-gray-700 mt-1 block hover:text-[#D9AD27] transition"
                  >
                    info@akoyalaundry.com
                  </NavLink>
                </div>

              </div>


              {/* Social Media */}

              <div className="pt-5">

                <h2 className="text-xl font-semibold mb-6 text-[#202020]">
                  {t("follow")}
                </h2>

                <div className="flex items-center gap-5">

                  <NavLink
                    to=" "
                    className="w-14 h-14 rounded-full bg-[#202020] text-white flex items-center justify-center hover:bg-[#D9AD27] transition duration-300"
                  >
                    <img src={instagram} alt="instagram" />
                  </NavLink>

                  <NavLink
                    to=" "
                    className="w-14 h-14 rounded-full bg-[#202020] text-white flex items-center justify-center hover:bg-[#D9AD27] transition duration-300"
                  >
                    <img src={Xthread} alt="threads" />
                  </NavLink>

                  <NavLink
                    to=" "
                    className="w-14 h-14 rounded-full bg-[#202020] text-white flex items-center justify-center hover:bg-[#D9AD27] transition duration-300"
                  >
                    <img src={whatsapp} alt="whatsapp" />
                  </NavLink>

                </div>

              </div>

            </div>


            <div data-aos="fade-left" className="bg-white rounded-2xl shadow-xl p-5 md:p-12 h-fit">

              <h2 className="text-xl font-semibold text-[#202020] mb-9">
                {t("message_h")}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">


                {/* Full Name */}

                <div className="flex flex-col gap-2">

                  <label
                    htmlFor="name"
                    className="text-base font-medium text-[#202020]"
                  >
                    {t("name_h")}
                  </label>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={(e) => { setFormData({ ...formData, name: e.target.value }) }}
                    placeholder={t("name_p")}
                    required
                    className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-5 py-5 outline-none focus:border-[#D9AD27] focus:ring-1 focus:ring-[#D9AD27] transition"
                  />

                </div>


                {/* Email Address */}

                <div className="flex flex-col gap-2">

                  <label
                    htmlFor="email"
                    className="text-base font-medium text-[#202020]"
                  >
                    {t("email_h")}
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => { setFormData({ ...formData, email: e.target.value }) }}
                    placeholder= {t("email_p")}
                    required
                    className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-5 py-5 outline-none focus:border-[#D9AD27] focus:ring-1 focus:ring-[#D9AD27] transition"
                  />

                </div>


                {/* Message */}

                <div className="flex flex-col gap-2">

                  <label
                    htmlFor="message"
                    className="text-base font-medium text-[#202020]"
                  >
                    {t("message")}
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={(e) => { setFormData({ ...formData, message: e.target.value }) }}
                    placeholder={t("message_p")}
                    rows="6"
                    required
                    className="w-full bg-[#FAFAFA] border border-gray-200 rounded-xl px-5 py-5 outline-none resize-y focus:border-[#D9AD27] focus:ring-1 focus:ring-[#D9AD27] transition"
                  />

                </div>


                {/* Submit Button */}

                <button
                  type="submit"
                  className="w-full bg-[#1D1D1D] text-white py-4 rounded-xl text-lg font-semibold hover:bg-[#D9AD27] transition duration-300"
                >
                  {t("message_button")}
                </button>

              </form>

            </div>

          </div>

        </section>

        <AkoyaLogo />
      </div>
    </>
  );
};

export default Contact;
