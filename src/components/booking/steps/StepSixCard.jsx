import React from "react";
import { useTranslation } from "react-i18next";

const StepSixCard = ({ bookingData, updateBooking }) => {
  
  const{t} = useTranslation('booking') ;

  return (
    <section>
      <h2 className="text-lg sm:text-xl text-gray-600 mb-6">
       {t("step6_card_q")}
      </h2>

      <div className="space-y-5">
        <div>
          <label className="block text-sm sm:text-base font-semibold mb-2">
           {t("from")}<span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            value={bookingData.cardFrom}
            onChange={(e) =>
              updateBooking("cardFrom", e.target.value)
            }
            placeholder={t("step6_from_placeholder")} 
            className="w-full text-sm sm:text-base border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#D9AF2E]"
          />
        </div>

        <div>
          <label className="block text-sm sm:text-base font-semibold mb-2">
           {t("to_optional")}
          </label>

          <input
            type="text"
            value={bookingData.cardTo}
            onChange={(e) =>
              updateBooking("cardTo", e.target.value)
            }
            placeholder={t("step6_to_placeholder")} 
            className="w-full text-sm sm:text-base border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#D9AF2E]"
          />
        </div>
      </div>
    </section>
  );
};

export default StepSixCard;