import React from "react";
import { useTranslation } from "react-i18next";

const StepFivePacking = ({
  packagingOptions,
  bookingData,
  updateBooking,
}) => {

  const {t} = useTranslation('booking')
  return (
    <section>
      <h2 className="text-lg sm:text-xl text-gray-600 mb-5">
        {t("step5_packaging_q")}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
        {packagingOptions.map((option) => (
          <div
            key={option.id}
            onClick={() => {
              updateBooking("packaging", option);
              updateBooking("packagingColor", "");
            }}
            className={`cursor-pointer border rounded-xl p-4 sm:p-5 text-center transition-all duration-300 ${
              bookingData.packaging?.id === option.id
                ? "border-[#D9AF2E] bg-[#fff9e8] shadow-md"
                : "border-gray-200 hover:border-[#D9AF2E]"
            }`}
          >
            <div className="h-24 flex items-center justify-center text-5xl">
              {option.image}
            </div>

            <h3 className="text-base sm:text-lg font-semibold mt-3">
              {t(option.name)}
            </h3>

            <p className="text-sm text-gray-500 mt-2 leading-5">
              {t(option.description)}
            </p>

            <p
              className={`text-sm font-semibold mt-3 ${
                option.price === 0
                  ? "text-green-600"
                  : "text-[#D9AF2E]"
              }`}
            >
              {option.price === 0
                ? t("free")
                : `+${option.price} ${t("currency")}`}
            </p>

            {/* Packaging Colors */}

            {option.colors.length > 0 &&
              bookingData.packaging?.id === option.id && (
                <div className="flex flex-wrap justify-center gap-2 mt-4">
                  {option.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        updateBooking("packagingColor", color);
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs border transition ${
                        bookingData.packagingColor === color
                          ? "bg-[#D9AF2E] text-white border-[#D9AF2E]"
                          : "bg-gray-100 border-transparent"
                      }`}
                    >
                      {t(color)}
                    </button>
                  ))}
                </div>
              )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default StepFivePacking;