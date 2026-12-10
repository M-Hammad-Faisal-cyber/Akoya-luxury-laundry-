import React from "react";
import { useTranslation } from "react-i18next";

const YesNoOptions = ({ value, onChange }) => {

  const{t} = useTranslation('booking') ;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
      {["Yes", "No"].map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={`rounded-lg border py-3 px-3 text-sm sm:text-base font-semibold transition-all duration-200 ${
            value === option
              ? "bg-[#fff9e8] border-[#D9AF2E] shadow-sm"
              : "bg-white border-gray-200 hover:border-[#D9AF2E]"
          }`}
        >
          {/* converted into the lower case because ye have yes and no in the files for translation in lower case  */}
          {t(option.toLowerCase())}
        </button>
      ))}
    </div>
  );
};

export default YesNoOptions;