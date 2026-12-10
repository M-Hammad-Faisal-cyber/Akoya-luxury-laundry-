import React from "react";
import { useTranslation } from "react-i18next";

const ServiceCard = ({ title, description, price, image, buttonText }) => {
  const { t } = useTranslation('services');

  return (
    <div data-aos="fade-up" className="w-full mx-auto bg-white rounded-[20px] overflow-hidden shadow-lg flex flex-col h-full">
      
      {/* Service Image */}
      <div className="relative h-[240px]">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Card Content */}
      <div className="p-4 md:p-6 flex flex-col flex-grow">
        
        <div className="flex-grow">

          {/* Title and Price */}
          <div className="flex justify-between items-start gap-3">
            <h3 className="text-ld md:text-xl font-semibold text-start">
              {title}
            </h3>
            <span className="text-[#D9AF2E] font-semibold text-lg whitespace-nowrap">
              {t('from')} {price} {t('currency')}
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-700 text-base md:text-md leading-6 mt-3 mb-4 text-start">
            {description}
          </p>
        </div>

        <div className="mt-auto">
          <hr className="border-[#E8E0C8] mb-6" />

          {/* Order Button */}
          <button className="w-full bg-[#D9AF2E] hover:bg-[#C49C25] py-3 rounded-xl text-lg font-medium transition-colors duration-300 flex justify-center items-center gap-2">
            {buttonText} <span>+</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default ServiceCard;
