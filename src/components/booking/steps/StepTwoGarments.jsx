import React from "react";
import { useTranslation } from "react-i18next";

const GarmentSection = ({ title, items, addGarment }) => {

  // garment section act as a template for the mens , and womens two lists 
  const { t } = useTranslation('booking');

  return (
    <div>
      <h3 className="text-base sm:text-lg font-semibold mb-3">
        {title}
      </h3>

      <div className="space-y-2">
        {items.map((garment) => (
          <div
            key={garment.name}
            // adding the on click on this div and not only on the plus icon
            onClick={() => addGarment(garment)}
            className="flex items-center justify-between gap-2 border border-gray-200 rounded-lg px-3 py-3 hover:border-[#D9AF2E] transition"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-lg shrink-0">
                {garment.icon}
              </span>

              <span className="text-sm sm:text-base truncate">
                {t(garment.name)}
              </span>
            </div>

            <button
              type="button"
              className="text-xl text-[#D9AF2E] font-bold hover:scale-125 transition px-2 shrink-0"
              aria-label={`Add ${t(garment.name)}`}
            >
              +
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const StepTwoGarments = ({ garments, addGarment }) => {

  const { t } = useTranslation('booking');
  return (
    <section>
      <h2 className="text-lg sm:text-xl text-gray-600 mb-5">
         {t("choose_garments")}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <GarmentSection
          title={t("men")}    
          items={garments.men}
          addGarment={addGarment}
        />

        <GarmentSection
          title={t("women")}  
          items={garments.women}
          addGarment={addGarment}
        />
      </div>
    </section>
  );
};

export default StepTwoGarments;