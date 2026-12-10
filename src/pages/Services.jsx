
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import ServiceHeroSlider from '../components/services/ServiceHeroSlider';
import ServiceCard from '../components/services/ServiceCard';

// Importing services data
import { servicesData } from '../data/servivesData';


const Services = () => {

  // initilizing the translation throught t 
  const {t} = useTranslation('services') ;

  // Available categories
  // saperating id for filter and key for translation
  const categories = [
    { id: "All", key: "cat_all" },
    { id: "Dry Cleaning", key: "cat_dry_cleaning" },
    { id: "Pressing", key: "cat_pressing" },
    { id: "Specialty", key: "cat_specialty" },
    { id: "Traditional", key: "cat_traditional" },
    { id: "Express", key: "cat_express" },
    { id: "Add-On", key: "cat_addon" }
  ];

  // Initially select All
  const [activeCategory, setActiveCategory] = useState("All");


  // Filtering services according to selected category
  const filteredServices = activeCategory === "All"
    ? servicesData
    : servicesData.filter((service) =>
        service.category === (
          activeCategory === "Add-On" ? "Addon" : activeCategory
        )
      );


  return (
    <>

      {/* Hero Section */}
      <ServiceHeroSlider />


      {/* Services Section */}
      <section className="bg-[#F8F5F2] py-14 md:py-20 px-5 md:px-10">

        <div className="max-w-5xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-8">

            <h2 className="text-xl md:text-4xl font-light text-[#1D1D1D]">
              {t("page_title")}
            </h2>

            <div className="flex items-center justify-center gap-5 mt-3">

              <span className="w-12 h-[2px] bg-[#D9AF2E]"></span>

              <h3 className="text-[#D9AF2E] font-semibold tracking-[0.15em] text-sm md:text-lg">
                 {t("page_subtitle")}
              </h3>

              <span className="w-12 h-[2px] bg-[#D9AF2E]"></span>

            </div>

          </div>


          {/* Category Buttons */}
          <div className="flex flex-wrap justify-center items-center gap-2 md:gap-3 mb-14">

            {categories.map((category) => (

              <button
                key={category.id}
                type="button"
                // id for the category selection
                onClick={() => setActiveCategory(category.id)}

                className={`px-4 md:px-8 py-3 rounded-full font-small text-sm md:text-md transition-all duration-300
                  
                  ${activeCategory === category.id
                    ? "bg-[#1D1D1D] text-[#D9AF2E] shadow-md"
                    : "bg-white text-[#1D1D1D] hover:bg-[#1D1D1D] hover:text-[#D9AF2E]"
                  }`}
              >
                {/* key got the translation */}
                 {t(category.key)}

              </button>

            ))}

          </div>


          {/* Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredServices.map((service) => (

              <ServiceCard
                key={service.id}
                // just like (item_1_title) and same for description 
                title={t(`item_${service.id}_title`)} 
                description={t(`item_${service.id}_desc`)}
                price={service.price}
                image={service.image}
                buttonText={t('btn_order')}
              />

            ))}

          </div>


          {/* No Services Found */}
          {filteredServices.length === 0 && (

            <p className="text-center text-gray-500 py-10">
              {t("no_services")}
            </p>

          )}

        </div>

      </section>

    </>
  );
};

export default Services;
