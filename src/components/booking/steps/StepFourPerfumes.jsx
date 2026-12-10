// import React from "react";
// import YesNoOptions from "../shared/YesNoOptions";

// const StepFourPerfume = ({ bookingData, updateBooking }) => {
//   return (
//     <section>
//       <h2 className="text-lg sm:text-xl text-gray-600">
//         Would you like your clothes to be perfumed?
//       </h2>

//       <YesNoOptions
//         value={bookingData.perfume}
//         onChange={(value) => updateBooking("perfume", value)}
//       />
//     </section>
//   );
// };

// export default StepFourPerfume;




import React from "react";
import { useTranslation } from "react-i18next";
import YesNoOptions from "../shared/YesNoOptions";
import maknoun from '../../../assets/images/maknoun.jpg';
import mad from '../../../assets/images/mad.jpg' ;
import lulwa from '../../../assets/images/lulwa.jpg' ;
import sadf from '../../../assets/images/sadf.jpg' ;

// Keep your existing perfume image imports above this array.

const fragrances = [
  {
    id: 1,
    name: "Maknoun",
    image: maknoun,
    description:
      "A luxurious fragrance that embodies the charm of a confident man. A refined blend of fresh fruits, elegant florals, and a warm base of musk and amber, leaving an unforgettable signature.",
    price: "7 QAR",
  },
  {
    id: 2,
    name: "Mad",
    image: mad,
    description:
      "A powerful masculine fragrance that radiates prestige and luxury. Its unique composition blends saffron, jasmine, and incense, with a leathery amber base for a timeless presence.",
    price: "7 QAR",
  },
  {
    id: 3,
    name: "Lulwa",
    image: lulwa,
    description:
      "The fragrance of radiant femininity, combining modern freshness with timeless elegance. A stunning blend of bergamot, ginger, and patchouli with a soft musky touch, leaving a memorable sparkle.",
    price: "7 QAR",
  },
  {
    id: 4,
    name: "Sadaf",
    image: sadf,
    description:
      "A refreshing fragrance for both men and women, featuring bright citrus notes, warm ginger, and ambergris for an elegant and long-lasting touch.",
    price: "7 QAR",
  },
];

const StepFourPerfume = ({ bookingData, updateBooking }) => {

  const {t} = useTranslation('booking') ;

  // Handle Yes/No selection
  const handlePerfumeChange = (value) => {
    updateBooking("perfume", value);

    // Reset fragrance and confirmation when user selects No
    if (value === "No") {
      updateBooking("selectedPerfume", "");
      updateBooking("perfumeConfirmed", false);
    }
  };

  // Separate women's and men's fragrances
  const womensFragrances = fragrances.filter((item) =>
    ["Lulwa", "Sadaf"].includes(item.name)
  );

  const mensFragrances = fragrances.filter((item) =>
    ["Maknoun", "Mad"].includes(item.name)
  );

  // Reusable fragrance card
  const renderFragranceCard = (fragrance) => {
    const isSelected =
      bookingData.selectedPerfume === fragrance.name;

    return (
      <button
        key={fragrance.id}
        type="button"
        onClick={() =>
          updateBooking("selectedPerfume", fragrance.name)
        }
        className={`w-full p-4 rounded-2xl border transition-all duration-300 text-center ${
          isSelected
            ? "border-[#D9AF2E] bg-[#FFFBEA] shadow-md"
            : "border-gray-200 bg-white hover:border-[#D9AF2E]"
        }`}
      >
        <img
          src={fragrance.image}
          alt={t(fragrance.name)}
          className="w-full h-52 sm:h-64 object-cover rounded-xl mb-4"
        />

        <h4 className="text-lg font-semibold text-gray-800">
          {t(fragrance.name)}
        </h4>

        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
          {t(`${fragrance.name}_desc`)}
        </p>

        <p className="text-[#D9AF2E] font-semibold mt-3">
          {t(fragrance.price)}
        </p>

        {isSelected && (
          <p className="mt-4 text-[#D9AF2E] font-semibold">
            ✓ {t("selected")}
          </p>
        )}
      </button>
    );
  };

  return (
    <section className="space-y-6">

      {/* Perfume Yes/No question */}
      <div>
        <h2 className="text-lg sm:text-xl text-gray-600">
          {t("step4_perfume_q")}
        </h2>

        <YesNoOptions
          value={bookingData.perfume}
          onChange={handlePerfumeChange}
        />
      </div>

      {/* Fragrance options - only when Yes */}
      {bookingData.perfume === "Yes" && (
        <div className="space-y-6">

          <h3 className="text-lg sm:text-xl font-semibold text-gray-700">
            {t("step4_choose_frag")} 
          </h3>

          {/* Women's fragrances */}
          <div>
            <h4 className="text-center text-xl font-semibold text-[#D9AF2E] mb-4 border-b pb-3">
              {t("women")} 
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {womensFragrances.map(renderFragranceCard)}
            </div>
          </div>

          {/* Men's fragrances */}
          <div>
            <h4 className="text-center text-xl font-semibold text-[#D9AF2E] mb-4 border-b pb-3">
              {t("men")} 
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {mensFragrances.map(renderFragranceCard)}
            </div>
          </div>

          {/* Allergy confirmation */}
          <div className="p-5 rounded-xl border border-blue-200 bg-blue-50">
            <label className="flex items-start gap-4 cursor-pointer">

              <input
                type="checkbox"
                checked={bookingData.perfumeConfirmed}
                onChange={(e) =>
                  updateBooking("perfumeConfirmed", e.target.checked)
                }
                className="w-6 h-6 mt-1 accent-blue-600 shrink-0 cursor-pointer"
              />

              <span>
                <span className="block text-blue-800 font-semibold">
                  {t("step4_allergy_confirm")}
                </span>

                <span className="block text-blue-500 text-sm mt-2">
                 {t("step4_allergy_note")}
                </span>
              </span>

            </label>
          </div>

        </div>
      )}

    </section>
  );
};

export default StepFourPerfume;
