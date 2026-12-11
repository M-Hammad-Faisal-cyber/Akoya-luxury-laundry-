
import React, { useState, useContext, useTransition } from "react";
import Data from "../../pages/Data";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";


const Footer = () => {
  const { t } = useTranslation('footer')

  // reciveing the data and destructuring the data 
  // const {
  //   services,
  //   contactInfo,
  //   socialLinks,
  //   footerLinks
  // } = useContext(Data);

  const { FooterData = {} } = useContext(Data);
  const {
    services = [],
    contactInfo = [],
    socialLinks = [],
    footerLinks = [],
  } = FooterData;

  // for saving the email form in the footer 
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    localStorage.setItem("Subscribed email", JSON.stringify(email));

    let result = localStorage.getItem("Subscribed email")

    console.log(result);

    // setting the email to null
    setEmail("");
  };

  return (
    <footer className="bg-[#1c1c1c] text-white">


      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-2 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:px-8">

        <div data-aos="fade-up">

          <img
            src="https://lundary.vercel.app/companylogo.png"
            alt="AKOYA Luxury Laundry"
            className="mb-8 w-48 object-contain"
          />

          <p className="max-w-sm text-base leading-6 text-gray-300">
            {t("f_paragraph")}
          </p>

          <div className="mt-5 flex items-center gap-6">

            {socialLinks.map((social) => (
              <NavLink
                key={social.name}
                className="text-xl text-gray-400 transition duration-300 hover:scale-110 hover:text-[#d9b52e]"
              >
                {/* assigned the names and then check and then conditional rendering  */}
                {social.name === "X" && "𝕏"}
                {social.name === "Instagram" && "◎"}
                {social.name === "Facebook" && "f"}
              </NavLink>
            ))}

          </div>
        </div>

        <div data-aos="fade-up">

          <h2 className="mb-8 text-lg font-semibold text-[#d9b52e]">
            {t("OUR SERVICES")}
          </h2>

          <ul className="space-y-3">

            {services.map((service, index) => (
              <li key={index}>

                <NavLink
                  to="#"
                  className="flex items-center gap-3 text-gray-300 transition hover:translate-x-1 hover:text-[#d9b52e]"
                >
                  <span className="text-[#d9b52e]">›</span>

                  {t(service)}
                </NavLink>

              </li>
            ))}

          </ul>
        </div>


        <div data-aos="fade-up">

          <h2 className="mb-8 text-lg font-semibold text-[#d9b52e]">
            {t("CONTACT US")}
          </h2>

          <ul className="space-y-3">

            {contactInfo.map((contact, index) => (
              <li
                key={index}
                className="flex items-start gap-4 text-gray-300"
              >

                <img src={contact.img} alt="icons" />

                <span className="break-words leading-7">
                  {t(contact.text)}
                </span>

              </li>
            ))}

          </ul>
        </div>


        <div data-aos="fade-up">

          <h2 className="mb-8 text-lg font-semibold text-[#d9b52e]">
            {t("NEWSLETTER")}
          </h2>

          <p className="mb-7 leading-7 text-gray-300">
            {t("n_paragraph")}
          </p>

          <form
            onSubmit={handleSubscribe}
            className="space-y-3"
          >

            <input
              type="email"
              placeholder={t("f_email_placeholder")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-md border border-[#6c5928] bg-[#292929] px-3 py-3 text-white outline-none transition placeholder:text-gray-400 focus:border-[#d9b52e]"
            />

            <button
              type="submit"
              className="w-full rounded-md bg-[#d9b52e] py-3 font-semibold text-black transition duration-300 hover:bg-[#edc83c]"
            >
              {t("f_subscribe")}
            </button>

          </form>
        </div>

      </div>


      <div className="border-t border-[#38332a]">

        <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-5 px-6 py-7 text-sm text-gray-400 md:flex-row lg:px-8">

          <p>
            © {new Date().getFullYear()} {t("f_copyright")}

          </p>

          <div className="flex flex-wrap justify-center gap-7">

            {footerLinks.map((link, index) => (
              <NavLink
                key={index}
                to="#"
                className="transition hover:text-[#d9b52e]"
              >
                {t(link)}
              </NavLink>
            ))}

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
