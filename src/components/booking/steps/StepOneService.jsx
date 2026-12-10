import React from "react";
import { useTranslation } from "react-i18next";

const StepOneService = ({ services, bookingData, updateBooking }) => {
  const {t} = useTranslation('booking')
  return (
    <section>
      <h2 className="text-lg sm:text-xl text-gray-600 mb-5">
        {t("choose_service")}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
        {services.map((service) => (
          <button
            type="button"
            key={service.id}
            onClick={() => updateBooking("serviceType", service)}
            className={`border rounded-xl p-4 sm:p-5 min-h-[175px] sm:min-h-[195px] flex flex-col items-center justify-center text-center transition-all duration-300 ${
              bookingData.serviceType?.id === service.id
                ? "bg-[#fff9e8] border-[#D9AF2E] shadow-md"
                : "border-gray-200 hover:border-[#D9AF2E] hover:shadow-sm"
            }`}
          >
            <span className="text-3xl mb-3">
              {service.icon}
            </span>

            <h3 className="text-base sm:text-lg font-semibold text-gray-900">
              {t(service.name)}
            </h3>

            <p className="text-sm text-gray-500 mt-2 leading-5">
              {t(service.description)}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
};

export default StepOneService;
