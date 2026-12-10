
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";


// array of objects to display the data ot the two cards dynaically 
const washOptions = [
    {
        id: "standard",
        icon: "🫧",
        titleKey: "wash1_title",
        descriptionKey: "wash1_desc",
        priceKey: "wash1_price",
    },
    {
        id: "express",
        icon: "⚡",
        titleKey: "wash2_title",
        descriptionKey: "wash2_desc",
        priceKey: "wash2_price",
    },
];

const WashExperience = () => {

    const { t } = useTranslation('home')

    //   use state to know which option is selected by user
    const [selectedWash, setSelectedWash] = useState("standard");

    // initiating the navigate  to send the user to navigate it to services page 
    const navigate = useNavigate();

    //  an alert messaage By using the BOM ANd handle the click on the button later on change it 
    const handleContinue = () => {
        alert(`You selected ${selectedWash} wash.`);
        navigate("/services");
    };

    return (
        <section className="w-full bg-white py-12 px-5 md:px-10 lg:px-16">


            <div
                data-aos="fade-up"
                data-aos-delay="300"
                className="text-center mb-14">

                <h2 className="text-3xl md:text-5xl font-bold text-[#222222]">
                    {t("wash_title")}
                </h2>

                <p className="text-[#D6B43D] text-lg font-semibold tracking-wide mt-5">
                    {t("wash_subtitle")}
                </p>

            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">

                {washOptions.map((option) => (

                    <div
                        key={option.id}
                        data-aos="fade-up"
                        data-aos-delay="500"
                        onClick={() => setSelectedWash(option.id)}
                        className="cursor-pointer rounded-[2rem] p-6 md:p-9 transition-all duration-300 bg-[#F3E1D9] shadow-lg hover:shadow-xl hover:shadow-black/30"
                    >

                        {/* Icon */}
                        <div className="text-5xl mb-4">
                            {option.icon}
                        </div>

                        {/* Title */}
                        <h3 className="text-xl md:text-2xl font-bold text-[#222222] mb-2">
                            {t(option.titleKey)}
                        </h3>

                        {/* Description */}
                        <p className="text-md leading-6 text-[#51443E] mb-4">
                            {t(option.descriptionKey)}
                        </p>

                        {/* Price */}
                        <p className="text-md md:text-lg font-semibold text-[#D6B43D]">
                            {t(option.priceKey)}
                        </p>

                    </div>

                ))}

            </div>

            <div className="flex justify-center mt-14">

                <button
                    data-aos="fade-up"
                    data-aos-delay="500"
                    onClick={handleContinue}
                    className="bg-[#D6B43D] hover:bg-[#C3A32E] text-black font-semibold text-md px-10 py-4 rounded-full shadow-md transition duration-300"
                >
                   {t("wash_button")}
                </button>

            </div>

        </section>
    );
};

export default WashExperience;
