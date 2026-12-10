
import React from "react";
import { useTranslation } from "react-i18next";

// Import fragrance images
import maknoun from "../../assets/images/maknoun.jpg";
import mad from "../../assets/images/mad.jpg";
import lulwa from "../../assets/images/lulwa.jpg";
import sadf from "../../assets/images/sadf.jpg";

// Fragrance data
const fragrances = [
  {
    id: 1,
    nameKey: "frag1_name",
    image: maknoun,
    descriptionKey: "frag1_desc",
    priceKey: "frag1_price",
  },
  {
    id: 2,
    nameKey: "frag2_name",
    image: mad,
    descriptionKey: "frag2_desc",
    priceKey: "frag2_price",
  },
  {
    id: 3,
    nameKey: "frag3_name",
    image: lulwa,
    descriptionKey: "frag3_desc",
    priceKey: "frag3_price",
  },
  {
    id: 4,
    nameKey: "frag4_name",
    image: sadf,
    descriptionKey: "frag4_desc",
    priceKey: "frag4_price",
  },
];

const SignatureFragrances = ({ onAdd }) => {
  const {t} = useTranslation('home') ;

  return (
    <section className="bg-[#F5F6F8] px-5 py-14 md:px-10 lg:px-16">

      <div className="mx-auto mb-10 max-w-4xl text-center">

        <h2 className="text-3xl font-bold text-[#1D2433] md:text-5xl">
          {t("fragrance_title")}
        </h2>

        <p className="mt-4 text-gray-600 md:text-lg">
          {t("fragrance_subtitle")}
        </p>

      </div>


      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">

        {fragrances.map((fragrance) => (

          <div
            key={fragrance.id}
            data-aos="zoom-in-up"
            data-aos-delay="200"
            className="w-full min-w-[17.5rem] flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
          >

            {/* Fragrance Image */}
            <div className=" h-44 w-full overflow-hidden">

              <img
                src={fragrance.image}
                alt={t(fragrance.nameKey)}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />

            </div>

            {/* Card Content */}
            <div className="flex flex-1 flex-col p-4">

              <h3 className="text-xl font-semibold text-[#1D2433]">
                {t(fragrance.nameKey)}
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                {t(fragrance.descriptionKey)}
              </p>

              {/* Price and Add Button */}
              <div className="mt-auto flex items-center justify-between gap-3 pt-6">

                <span className="text-xl font-bold text-[#D9AF2E]">
                  {t(fragrance.priceKey)}
                </span>

                <button
                  onClick={() => onAdd(fragrance)}
                  className="rounded-full bg-[#D9AF2E] px-6 py-2 text-base font-semibold text-white transition-all duration-300 hover:bg-[#c49c25]"
                >
                  {t("fragrance_button")}
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default SignatureFragrances;
