
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import plasticWrap from '../../assets/images/suit-plastic_img1.jpeg';
import fabricWrap from '../../assets/images/package_img2.jpg';
import box from '../../assets/images/Box_img3.jpeg';
import yellow_check from '../../assets/Yellow_check.svg';
import white_shopping_bag from '../../assets/white_shopping-bag.svg'


// Packaging data
const packagingOptions = [
  {
    id: 1,
    nameKey: "wrap1_name",
    image: plasticWrap,
    priceKey: "wrap1_price",
    descriptionKey: "wrap1_desc",
    featureKeys: ["wrap1_f1", "wrap1_f2", "wrap1_f3", "wrap1_f4"],
  },
  {
    id: 2,
    nameKey: "wrap2_name",
    image: fabricWrap,
    priceKey: "wrap2_price",
    descriptionKey: "wrap2_desc",
    featureKeys: ["wrap2_f1", "wrap2_f2", "wrap2_f3", "wrap2_f4"],
  },
  {
    id: 3,
    nameKey: "wrap3_name",
    image: box,
    priceKey: "wrap3_price",
    descriptionKey: "wrap3_desc",
    featureKeys: ["wrap3_f1", "wrap3_f2", "wrap3_f3", "wrap3_f4"],
  },
];

const PackagingOptions = () => {

  const { t } = useTranslation("home")
  // using a usestate to see the  different effect on the selected options 
  // but setting its value initially to the null so that no option is selected by default 
  const [selectedPackaging, setSelectedPackaging] = useState(null);

  const navigate = useNavigate();

  // Navigate to booking page
  const handleBooking = () => {

    if (selectedPackaging === null) {
      alert("Please select a packaging option first!");
      return;
    }

    const selectedOption = packagingOptions.find(
      (option) => option.id === selectedPackaging
    );

    navigate("/booking", {
      // using the navigation state to transfer the additional data to other page 
      state: {
        // property name : actual data
        selectedPackaging: selectedOption,
      },
    });
  };

  return (
    <section className=" bg-[#FAF9F7] ">
      <div className="w-full max-w-6xl mx-auto ">
        <div data-aos="fade-up" className="mx-auto mb-16 text-center">

          <h2 className="text-xl font-light text-[#1D1D1D] md:text-4xl">
            {t("packing_title")}
          </h2>

          <div className="mt-3 flex items-center justify-center gap-3">

            <span className="h-[1.5px]  w-12 bg-[#D9AF2E]"></span>

            <p className="text-sm font-semibold tracking-widest text-[#D9AF2E] md:text-lg">
              {t("packing_subtitle")}
            </p>

            <span className="h-[2px] w-12 bg-[#D9AF2E]"></span>

          </div>
        </div>


        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">

          {packagingOptions.map((option) => {

            // Checking and getting the card whoes id is selected 
            const isSelected = selectedPackaging === option.id;

            return (

              <div
                data-aos="fade-up"
                data-aos-delay="200"
                key={option.id}
                onClick={() => setSelectedPackaging(option.id)}
                className={`relative cursor-pointer overflow-visible rounded-[1.5rem] bg-white transition-all duration-300
                ${isSelected
                    ? "border-[3px] border-[#D9AF2E] shadow-xl"
                    : "border border-gray-200 shadow-md hover:-translate-y-2 hover:shadow-xl"
                  }`}
              >

                {/*conditional rendering and if selected or true then displays the ribbon */}
                {isSelected && (
                  <div className="absolute -right-8 top-1 z-20 w-36 rotate-315 bg-[#D9AF2E] py-2 text-center text-xs font-semibold tracking-wider text-white shadow-md">
                   {t("Selected")}
                  </div>
                )}


                {/* Image Container */}
                <div className="relative h-[25rem] overflow-hidden 	rounded-t-[1.25rem] bg-gray-100">

                  <img
                    src={option.image}
                    alt={t(option.nameKey)}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />

                  {/* Price Badge */}
                  <span
                    className={`absolute bottom-4 left-5 rounded-full px-6 py-2 text-sm font-semibold shadow-md
                    ${
                      // if true it make the badge opposite to other options 
                      isSelected
                        ? "bg-[#1D1D1D] text-[#D9AF2E]"
                        : "bg-[#D9AF2E] text-[#1D1D1D]"
                      }`}
                  >
                    {t(option.priceKey)}
                  </span>

                </div>


                {/* Card Content */}
                <div className="rounded-b-[20px] bg-white pl-8 p-4">

                  <h3 className="text-xl font-semibold text-[#1D1D1D]">
                    {t(option.nameKey)}
                  </h3>

                  <p className="mt-2 text-sm leading-5 text-gray-600">
                    {t(option.descriptionKey)}
                  </p>


                  {/* Features */}
                  <ul className="mt-3 space-y-2">

                    {option.featureKeys.map((featurekey, index) => (

                      <li
                        key={index}
                        className="flex items-center gap-2 text-sm text-gray-700 md:text-base"
                      >

                        <img className=" h-4 w-4" src={yellow_check} alt="yellow_checks" />

                        {t(featurekey)}

                      </li>

                    ))}

                  </ul>

                </div>

              </div>

            );

          })}

        </div>


        {/* Booking Button */}
        <div data-aos="fade-up" data-aos-delay="400" className="mt-14 pb-8 flex justify-center">

          <button
            onClick={handleBooking}
            className="flex items-center gap-3 rounded-full bg-[#1D1D1D] px-6 py-3 text-base font-semibold tracking-wide text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#D9AF2E]/60"
          >
            {t("packing_button")}

            <img src={white_shopping_bag} alt="white bag icon" />

          </button>

        </div>
      </div>
    </section>
  );
};

export default PackagingOptions;

