// import React from "react";
// import YesNoOptions from "../shared/YesNoOptions";

// const StepThreePreferences = ({ bookingData, updateBooking }) => {
//   return (
//     <section className="space-y-8">
//       <div>
//         <h2 className="text-lg sm:text-xl text-gray-600">
//           Do you want us to steam the garments?
//         </h2>

//         <YesNoOptions
//           value={bookingData.steam}
//           onChange={(value) => updateBooking("steam", value)}
//         />
//       </div>

//       <div>
//         <h2 className="text-lg sm:text-xl text-gray-600">
//           Would you like your clothes to be incensed with Oud?
//         </h2>

//         <YesNoOptions
//           value={bookingData.oud}
//           onChange={(value) => updateBooking("oud", value)}
//         />
//       </div>
//     </section>
//   );
// };

// export default StepThreePreferences;






import React from "react";
import { useTranslation } from "react-i18next";
import YesNoOptions from "../shared/YesNoOptions";


const StepThreePreferences = ({ bookingData, updateBooking }) => {

  const {t} = useTranslation('booking')

  const handleOudChange = (value) => {
    updateBooking("oud", value);

    // Reset Oud selection and confirmation when changing the answer
    updateBooking("oudType", "");
    updateBooking("oudConfirmed", false);
  };

  return (
    <section className="space-y-8">

      {/* Steam option - unchanged */}
      <div>
        <h2 className="text-lg sm:text-xl text-gray-600">
          {t("step3_steam_q")}
        </h2>

        <YesNoOptions
          value={bookingData.steam}
          onChange={(value) => updateBooking("steam", value)}
        />
      </div>

      {/* Oud option */}
      <div>
        <h2 className="text-lg sm:text-xl text-gray-600">
          {t("step3_oud_q")}
        </h2>

        <YesNoOptions
          value={bookingData.oud}
          onChange={handleOudChange}
        />

        {/* Show Oud card only when Yes is selected */}
        {bookingData.oud === "Yes" && (
          <div className="mt-6">

            <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-6">
               {t("step3_choose_oud")}
            </h3>

            {/* Oud selection card */}
            <button
              type="button"
              onClick={() =>
                updateBooking("oudType", "Premium Cambodian Oud")
              }
              className={`w-full sm:w-[min(100%,33.5rem)] p-5 rounded-2xl border transition-all duration-300 text-center
                ${
                  bookingData.oudType === "Premium Cambodian Oud"
                    ? "border-[#D9AF2E] bg-[#FFFBEA] shadow-md"
                    : "border-gray-200 bg-white hover:border-[#D9AF2E]"
                }`}
            >
              <img
                src="https://lundary.vercel.app/home/fragrance.jpg"
                alt="Premium Cambodian Oud"
                className="w-full max-w-[280px] h-[220px] object-cover mx-auto mb-5"
              />

              <h4 className="text-lg font-semibold text-gray-800">
                {/* 3. We use the English name as the key for the translation */}
                {t("Premium Cambodian Oud")}
              </h4>

              <p className="text-gray-500 mt-2">
                {t("step3_oud_desc")}
              </p>
            </button>

            {/* Allergy confirmation */}
            <div className="mt-6 p-5 rounded-xl border border-blue-200 bg-blue-50">

              <label className="flex items-start gap-4 cursor-pointer">

                <input
                  type="checkbox"
                  checked={bookingData.oudConfirmed}
                  onChange={(e) =>
                    updateBooking("oudConfirmed", e.target.checked)
                  }
                  className="w-6 h-6 mt-1 accent-blue-600 shrink-0 cursor-pointer"
                />

                <span>
                  <span className="block text-blue-800 font-semibold">
                    {t("step3_allergy_confirm")}
                  </span>

                  <span className="block text-blue-500 text-sm mt-2">
                    {t("step3_allergy_note")}
                  </span>
                </span>

              </label>
            </div>

          </div>
        )}
      </div>

    </section>
  );
};

export default StepThreePreferences;
