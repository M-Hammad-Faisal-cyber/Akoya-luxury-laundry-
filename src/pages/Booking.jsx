import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

// Importing the six booking step components
import StepOneService from "../components/booking/steps/StepOneService";
import StepTwoGarments from "../components/booking/steps/StepTwoGarments";
import StepThreePreferences from "../components/booking/steps/StepThreePreferences";
import StepFourPerfume from "../components/booking/steps/StepFourPerfumes";
import StepFivePackaging from "../components/booking/steps/StepFivePacking";
import StepSixCard from "../components/booking/steps/StepSixCard";

// BOOKING DATA

const services = [
  {
    id: 1,
    name: "Washing & Ironing",
    icon: "👕",
    description: "Complete washing with ironing",
  },
  {
    id: 2,
    name: "Washing, Ironing, and Perfume Services",
    icon: "✨",
    description: "Complete washing with ironing and perfume services",
  },
  {
    id: 3,
    name: "Dry Clean",
    icon: "👔",
    description: "Professional dry cleaning",
  },
];

const garments = {
  men: [
    { name: "Thobe", icon: "👔", price: 10 },
    { name: "Bisht", icon: "🧥", price: 10 },
    { name: "Men's Suit", icon: "👨‍💼", price: 10 },
    { name: "Ghutra", icon: "👳", price: 10 },
    { name: "Shirt", icon: "👕", price: 10 },
    { name: "Tie", icon: "👔", price: 10 },
  ],
  women: [
    { name: "Abaya", icon: "👩", price: 10 },
    { name: "Long Dress", icon: "👗", price: 10 },
    { name: "Short Dress", icon: "👗", price: 10 },
    { name: "Jalabiya", icon: "👘", price: 10 },
    { name: "Scarf", icon: "🧣", price: 10 },
    { name: "Silk Blouse", icon: "👚", price: 10 },
  ],
};

const packagingOptions = [
  {
    id: 1,
    name: "Plastic Packaging",
    description: "Standard plastic bag packaging",
    price: 0,
    image: "🛍️",
    colors: [],
  },
  {
    id: 2,
    name: "Premium Fabric Packaging",
    description: "Luxury fabric bag packaging",
    price: 0,
    image: "🧥",
    colors: ["Gray Light", "Cream"],
  },
  {
    id: 3,
    name: "Luxury Gift Box",
    description: "Elegant gift box packaging",
    price: 4,
    image: "🎁",
    colors: [],
  },
];

// MAIN BOOKING COMPONENT

const Booking = () => {
  const { t } = useTranslation('booking');

  const [currentStep, setCurrentStep] = useState(1);

  const [bookingData, setBookingData] = useState({
    serviceType: null,
    selectedGarments: [],
    steam: "",
    oud: "",
    oudType: "",
    // check box confirmation is checked or not initially false
    oudConfirmed: false,
    perfume: "",
    // selected perfumes that show which perfume is selected (name)
    selectedPerfume: "",
    // check box confirmation is checked or not initially false 
    perfumeConfirmed: false,
    packaging: null,
    packagingColor: "",
    cardFrom: "",
    cardTo: "",

  });

  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(false);
  const [couponMessage, setCouponMessage] = useState("");

  // Guest Order Modal State
  const [showGuestModal, setShowGuestModal] = useState(false);

  // Guest Information State
  const [guestInfo, setGuestInfo] = useState({
    fullName: "",
    email: "",
    whatsapp: "+974",
    unitNumber: "",
    zone: "",
    street: "",
    buildingNumber: "",
  });

  // UPDATE BOOKING DATA

  const updateBooking = (key, value) => {
    setBookingData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // UPDATE GUEST INFORMATION
  const updateGuestInfo = (key, value) => {
    setGuestInfo((prev) => ({
      ...prev,
      [key]: value,
    }));
  };


  // HANDLE GUEST ORDER SUBMISSION
  const handleGuestSubmit = (e) => {
    e.preventDefault();

    if (
      !guestInfo.fullName.trim() ||
      !guestInfo.whatsapp.trim() ||
      guestInfo.whatsapp.trim() === "+974" ||
      !guestInfo.zone.trim() ||
      !guestInfo.street.trim() ||
      !guestInfo.buildingNumber.trim()
    ) {
      alert("Please complete all required fields.");
      return;
    }

    const order = {
      ...bookingData,
      guestInfo,
      subtotal,
      discount,
      finalPrice,
    };

    console.log("Akoya Booking:", order);

    setShowGuestModal(false);

    alert(t("alert_success"));
  };

  // GARMENT HANDLERS

  const addGarment = (garment) => {
    setBookingData((prev) => {
      const existing = prev.selectedGarments.find(
        (item) => item.name === garment.name
      );

      if (existing) {
        return {
          ...prev,
          selectedGarments: prev.selectedGarments.map((item) =>
            item.name === garment.name
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }

      return {
        ...prev,
        selectedGarments: [
          ...prev.selectedGarments,
          { ...garment, quantity: 1 },
        ],
      };
    });
  };

  const increaseQuantity = (name) => {
    setBookingData((prev) => ({
      ...prev,
      selectedGarments: prev.selectedGarments.map((item) =>
        item.name === name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ),
    }));
  };

  const decreaseQuantity = (name) => {
    setBookingData((prev) => ({
      ...prev,
      selectedGarments: prev.selectedGarments
        .map((item) =>
          item.name === name
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0),
    }));
  };

  const removeGarment = (name) => {
    setBookingData((prev) => ({
      ...prev,
      selectedGarments: prev.selectedGarments.filter(
        (item) => item.name !== name
      ),
    }));
  };

  // PRICE CALCULATIONS

  const garmentTotal = useMemo(() => {
    return bookingData.selectedGarments.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }, [bookingData.selectedGarments]);

  const packagingPrice = bookingData.packaging?.price || 0;

  const subtotal = garmentTotal + packagingPrice;

  const discount = appliedCoupon ? subtotal * 0.1 : 0;

  const finalPrice = Math.max(0, subtotal - discount);

  // COUPON HANDLER

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "AKOYA1010") {
      setAppliedCoupon(true);
      setCouponMessage(t("coupon_success"));
    } else {
      setAppliedCoupon(false);
      setCouponMessage(t("coupon_error"));
    }

  };
  // STEP 3 VALIDATION

  const isStepThreeValid =
    bookingData.steam !== "" &&
    (
      bookingData.oud === "No" ||
      (
        bookingData.oud === "Yes" &&
        bookingData.oudType !== "" &&
        bookingData.oudConfirmed
      )
    );

  // validating the step 4 
  const isStepFourValid =
    // chevcking that the perfume have yes or no value if no valid 
    // id yes then the perfumeconfirmed true
    bookingData.perfume === "No" ||
    (
      bookingData.perfume === "Yes" &&
      bookingData.selectedPerfume !== "" &&
      bookingData.perfumeConfirmed === true
    );



  console.log("STEP 3 DEBUG:", {
    steam: bookingData.steam,
    oud: bookingData.oud,
    oudType: bookingData.oudType,
    oudConfirmed: bookingData.oudConfirmed,
    isStepThreeValid,
  });


  // STEP VALIDATION

  const nextStep = () => {
    if (currentStep === 1 && !bookingData.serviceType) {
      alert(t("alert_srv"));
      return;
    }

    if (
      currentStep === 2 &&
      bookingData.selectedGarments.length === 0
    ) {
      alert(t("alert_garment"));
      return;
    }



    if (currentStep === 3 && !isStepThreeValid) {
      alert(t("alert_steam_oud"));
      return;
    }

    if (currentStep === 4 && !isStepFourValid) {
      alert(t("alert_perfume"));
      return;
    }

    if (currentStep === 5) {
      if (!bookingData.packaging) {
        alert(t("alert_packaging"));
        return;
      }

      if (
        bookingData.packaging.colors.length > 0 &&
        !bookingData.packagingColor
      ) {
        alert(t("alert_packaging_color"));
        return;
      }
    }

    if (currentStep === 6) {
      if (!bookingData.cardFrom.trim()) {
        alert(t("alert_name"));
        return;
      }

      const order = {
        ...bookingData,
        subtotal,
        discount,
        finalPrice,
      };

      console.log("Akoya Booking:", order);

      alert(t("alert_success"));
      return;
    }

    setCurrentStep((prev) => prev + 1);
  };

  const previousStep = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  // ORDER SUMMARY

  const OrderSummary = () => (
    <aside className="w-full bg-white rounded-xl shadow-lg overflow-hidden lg:sticky lg:top-5">
      <div className="border-b p-4 text-center">
        <h2 className="text-lg sm:text-xl font-bold text-[#D9AF2E]">
          {t("order_summary")}
        </h2>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {/* Service Type */}

        <div className="flex items-center justify-between gap-2 border-b pb-3">
          <span className="text-sm font-semibold">
            {t("srv_type")}
          </span>

          {bookingData.serviceType ? (
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-sm truncate">
                {bookingData.serviceType.icon}{""}
                {t(bookingData.serviceType.name)}
              </span>

              <button
                type="button"
                onClick={() => updateBooking("serviceType", null)}
                className="text-red-500 text-sm"
              >
                ×
              </button>
            </div>
          ) : (
            <span className="text-xs text-gray-400">
              {t("not_selected")}
            </span>
          )}
        </div>

        {/* Garments */}

        <div>
          <h3 className="text-sm font-semibold mb-2">
            {t("garments")}
          </h3>

          {bookingData.selectedGarments.length > 0 ? (
            <div className="space-y-2">
              {bookingData.selectedGarments.map((item) => (
                <div
                  key={item.name}
                  className="bg-gray-50 rounded-lg p-3"
                >
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-sm font-medium">
                      {t(item.name)}
                    </span>

                    <button
                      type="button"
                      onClick={() => removeGarment(item.name)}
                      className="text-red-500 text-sm"
                    >
                      ×
                    </button>
                  </div>

                  <div className="flex justify-between items-center mt-2 gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => decreaseQuantity(item.name)}
                        className="bg-gray-200 rounded-md w-8 h-8 text-sm"
                      >
                        -
                      </button>

                      <span className="text-sm w-4 text-center">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() => increaseQuantity(item.name)}
                        className="bg-gray-200 rounded-md w-8 h-8 text-sm"
                      >
                        +
                      </button>
                    </div>

                    <span className="text-sm font-medium">
                      {item.price * item.quantity} {t("currency")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400">
              {t("no_garments")}
            </p>
          )}
        </div>

        {/* Additional Services */}

        {(bookingData.steam ||
          bookingData.oud ||
          bookingData.perfume) && (
            <div className="border-t pt-3 space-y-2">
              {bookingData.steam && (
                <p className="text-sm flex justify-between">
                  <span>{t("steam")}</span>
                  <span>{bookingData.steam}</span>
                </p>
              )}

              {bookingData.oud && (
                <p className="text-sm flex justify-between">
                  <span>{t("oud")}</span>
                  <span>{bookingData.oud}</span>
                </p>
              )}

              {bookingData.perfume && (
                <p className="text-sm flex justify-between">
                  <span>{t("perfume")}</span>
                  <span>{bookingData.perfume}</span>
                </p>
              )}
            </div>
          )}

        {/* Packaging */}

        {bookingData.packaging && (
          <div className="border-t pt-3">
            <div className="flex justify-between gap-2 text-sm">
              <span>{t("packaging")}</span>
              <span className="text-right">
                {t(bookingData.packaging.name)}
              </span>
            </div>

            {bookingData.packagingColor && (
              <p className="text-xs text-gray-500 mt-1">
                {t("color")} {t(bookingData.packagingColor)}
              </p>
            )}

            <p className="text-sm text-right mt-1">
              {packagingPrice}{t("currency")}
            </p>
          </div>
        )}
      </div>

      {/* Coupon and Price */}

      <div className="border-t bg-gray-50 p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={coupon}
            onChange={(e) => {
              setCoupon(e.target.value);
              setAppliedCoupon(false);
            }}
            placeholder={t("enter_coupon")}
            className="min-w-0 w-full flex-1 text-sm border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:border-[#D9AF2E]"
          />

          <button
            type="button"
            onClick={applyCoupon}
            className="bg-[#D9AF2E] text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#c49c25] transition"
          >
            {t("apply_coupon")}
          </button>
        </div>

        {couponMessage && (
          <p
            className={`text-xs mt-2 ${appliedCoupon ? "text-green-600" : "text-red-500"
              }`}
          >
            {couponMessage}
          </p>
        )}

        {appliedCoupon && (
          <div className="flex justify-between text-sm mt-3">
            <span>{t("discount")} (10%):</span>
            <span className="text-green-600">
              -{discount.toFixed(2)} {t("currency")}
            </span>
          </div>
        )}

        <div className="flex justify-between items-center mt-5 gap-2">
          <strong className="text-base sm:text-lg text-gray-700">
            {t("final_price")}
          </strong>

          <strong className="text-base sm:text-lg text-[#D9AF2E]">
            {finalPrice.toFixed(2)} {t("currency")}
          </strong>
        </div>

        {/* Book Now Button - Show only when Step 6 is completed check that it is null or not */}
        {currentStep === 6 && bookingData.cardFrom.trim() !== "" && (
          <button
            type="button"
            onClick={() => setShowGuestModal(true)}
            className="w-full mt-4 bg-[#D9AF2E] text-white py-3 rounded-lg font-semibold shadow-md hover:bg-[#c49c25] transition"
          >
            {t("btn_submit")}
          </button>
        )}
      </div>
    </aside>
  );

  // RENDER THE CURRENT STEP

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <StepOneService
            services={services}
            bookingData={bookingData}
            updateBooking={updateBooking}
          />
        );

      case 2:
        return (
          <StepTwoGarments
            garments={garments}
            addGarment={addGarment}
          />
        );

      case 3:
        return (
          <StepThreePreferences
            bookingData={bookingData}
            updateBooking={updateBooking}
          />
        );

      case 4:
        return (
          <StepFourPerfume
            bookingData={bookingData}
            updateBooking={updateBooking}
          />
        );

      case 5:
        return (
          <StepFivePackaging
            packagingOptions={packagingOptions}
            bookingData={bookingData}
            updateBooking={updateBooking}
          />
        );

      case 6:
        return (
          <StepSixCard
            bookingData={bookingData}
            updateBooking={updateBooking}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#493b20] via-[#a99b82] to-[#e8e3d9] py-5 px-3 sm:px-5 lg:py-8">

      <div className="w-full max-w-7xl mt-16 mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1.8fr)_minmax(280px,0.9fr)] gap-4 lg:gap-5 items-start">

        {/* BOOKING FORM */}

        <main className="w-full bg-white rounded-xl shadow-lg overflow-hidden min-w-0">

          {/* Header */}

          <div className="bg-gradient-to-r from-[#302719] to-[#66553b] text-center py-5 sm:py-6 px-3">
            <h1 className="text-[#D9AF2E] text-xl sm:text-2xl tracking-wide">
              {t("header_title")}
            </h1>

            <p className="text-white text-sm sm:text-base mt-2">
              {t("step_of", { current: currentStep, total: 6 })}
            </p>

            <div className="max-w-sm mx-auto bg-white/30 h-1 rounded-full mt-4 overflow-hidden">
              <div
                className="bg-[#D9AF2E] h-full transition-all duration-300"
                style={{
                  width: `${(currentStep / 6) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Form Content */}

          <div className="p-4 sm:p-6 lg:p-7 min-h-[380px]">
            {renderCurrentStep()}
          </div>

          {/* Navigation Buttons */}

          <div className="border-t bg-gray-50 p-4 sm:p-5 flex justify-between items-center gap-3">
            <button
              type="button"
              onClick={previousStep}
              disabled={currentStep === 1}
              className="px-5 sm:px-7 py-2.5 sm:py-3 border border-gray-300 rounded-lg text-sm sm:text-base font-semibold hover:bg-gray-100 disabled:opacity-0 disabled:pointer-events-none"
            >
              {t("btn_back")}
            </button>

            {/* <button
              type="button"
              onClick={nextStep}
              className="px-6 sm:px-8 py-2.5 sm:py-3 bg-[#D9AF2E] text-white rounded-lg text-sm sm:text-base font-semibold shadow-md hover:bg-[#c49c25] transition"
            >
              {currentStep === 6 ? "Submit Booking" : "Next"}
            </button> */}
            {/* 
            <button
              type="button"
              onClick={nextStep}
              // disabled the next button when the step is 3 and the condition is not valid 
              disabled={
                (currentStep === 3 && !isStepThreeValid) ||
                (currentStep === 4 && !isStepFourValid)
              }
              className={`px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-semibold shadow-md transition
               ${currentStep === 3 && !isStepThreeValid
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-[#D9AF2E] text-white hover:bg-[#c49c25]"
                }`}
            >
              {currentStep === 6 ? t("btn_submit") : t("btn_next")}
            </button> */}

            {currentStep !== 6 && (
              <button
                type="button"
                onClick={nextStep}
                disabled={
                  (currentStep === 3 && !isStepThreeValid) ||
                  (currentStep === 4 && !isStepFourValid)
                }
                className={`px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-semibold shadow-md transition
                  ${(currentStep === 3 && !isStepThreeValid) ||
                    (currentStep === 4 && !isStepFourValid)
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-[#D9AF2E] text-white hover:bg-[#c49c25]"
                  }`}
              >
                {t("btn_next")}
              </button>
            )}

          </div>
        </main>

        {/* ORDER SUMMARY */}


        {/*render it as a react component  so i am facing the issue of clicking the input filed every time a re render it  */}
        {/* <OrderSummary /> */}

        {/* 	Call it as a normal JavaScript function inside JSX.  */}
        {/* because it is decleared in the booking jsx  */}
        {OrderSummary()}

        {/* GUEST ORDER INFORMATION MODAL */}

        {/* GUEST ORDER INFORMATION MODAL */}

        {showGuestModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-3">

            <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[85vh] overflow-y-auto">

              {/* MODAL HEADER */}

              <div className="bg-gradient-to-r from-[#302719] to-[#66553b] px-5 py-3 flex justify-between items-center">

                <div className="flex items-center gap-3">

                  <div className="w-9 h-9 rounded-full bg-[#D9AF2E] flex items-center justify-center text-white text-lg">
                    ♙
                  </div>

                  <div>
                    <h2 className="text-white text-base sm:text-lg font-bold">
                      Guest Order Information
                    </h2>

                    <p className="text-gray-200 text-xs mt-0.5">
                      Please provide your contact details to place the order
                    </p>
                  </div>

                </div>

                <button
                  type="button"
                  onClick={() => setShowGuestModal(false)}
                  className="text-white text-xl hover:text-[#D9AF2E]"
                >
                  ×
                </button>

              </div>

              {/* MODAL FORM */}

              <form onSubmit={handleGuestSubmit} className="p-4 sm:p-5">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                  {/* FULL NAME */}

                  <div>
                    <label className="block text-xs sm:text-sm font-semibold mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="text"
                      required
                      value={guestInfo.fullName}
                      onChange={(e) =>
                        updateGuestInfo("fullName", e.target.value)
                      }
                      placeholder="Enter your full name"
                      className="w-full text-sm border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#D9AF2E]"
                    />
                  </div>

                  {/* EMAIL */}

                  <div>
                    <label className="block text-xs sm:text-sm font-semibold mb-1">
                      Email Address (Optional)
                    </label>

                    <input
                      type="email"
                      value={guestInfo.email}
                      onChange={(e) =>
                        updateGuestInfo("email", e.target.value)
                      }
                      placeholder="your@email.com (optional)"
                      className="w-full text-sm border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#D9AF2E]"
                    />
                  </div>

                  {/* WHATSAPP */}

                  <div className="sm:col-span-2">
                    <label className="block text-xs sm:text-sm font-semibold mb-1">
                      WhatsApp Number <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="tel"
                      required
                      value={guestInfo.whatsapp}
                      onChange={(e) =>
                        updateGuestInfo("whatsapp", e.target.value)
                      }
                      className="w-full text-sm border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#D9AF2E]"
                    />
                  </div>

                  {/* DELIVERY ADDRESS */}

                  <div className="sm:col-span-2">

                    <h3 className="text-sm font-semibold mb-2">
                      Delivery Address <span className="text-red-500">*</span>
                    </h3>

                    {/* UNIT NUMBER */}

                    <label className="block text-xs sm:text-sm font-medium mb-1">
                      Unit Number <span className="text-gray-400">(Optional)</span>
                    </label>

                    <input
                      type="text"
                      value={guestInfo.unitNumber}
                      onChange={(e) =>
                        updateGuestInfo("unitNumber", e.target.value)
                      }
                      placeholder="e.g., 101"
                      className="w-full text-sm border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#D9AF2E] mb-3"
                    />

                    {/* ZONE, STREET, BUILDING */}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                      <div>
                        <label className="block text-xs sm:text-sm font-medium mb-1">
                          Zone <span className="text-red-500">*</span>
                        </label>

                        <input
                          type="text"
                          required
                          value={guestInfo.zone}
                          onChange={(e) =>
                            updateGuestInfo("zone", e.target.value)
                          }
                          placeholder="e.g., Zone 38"
                          className="w-full min-w-0 text-sm border border-gray-300 rounded-lg px-2.5 py-2 outline-none focus:border-[#D9AF2E]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs sm:text-sm font-medium mb-1">
                          Street <span className="text-red-500">*</span>
                        </label>

                        <input
                          type="text"
                          required
                          value={guestInfo.street}
                          onChange={(e) =>
                            updateGuestInfo("street", e.target.value)
                          }
                          placeholder="e.g., Al Sadd"
                          className="w-full min-w-0 text-sm border border-gray-300 rounded-lg px-2.5 py-2 outline-none focus:border-[#D9AF2E]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs sm:text-sm font-medium mb-1">
                          Building Number <span className="text-red-500">*</span>
                        </label>

                        <input
                          type="text"
                          required
                          value={guestInfo.buildingNumber}
                          onChange={(e) =>
                            updateGuestInfo("buildingNumber", e.target.value)
                          }
                          placeholder="e.g., 25"
                          className="w-full min-w-0 text-sm border border-gray-300 rounded-lg px-2.5 py-2 outline-none focus:border-[#D9AF2E]"
                        />
                      </div>

                    </div>
                  </div>

                </div>

                {/* MODAL FOOTER BUTTONS */}

                <div className="flex flex-col-reverse sm:flex-row gap-3 mt-5">

                  <button
                    type="button"
                    onClick={() => setShowGuestModal(false)}
                    className="w-full sm:w-1/2 border border-gray-300 rounded-lg py-2.5 text-sm font-semibold hover:bg-gray-100 transition"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="w-full sm:w-1/2 bg-[#D9AF2E] text-white rounded-lg py-2.5 text-sm font-semibold shadow-md hover:bg-[#c49c25] transition"
                  >
                    Proceed with Order
                  </button>

                </div>

              </form>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Booking;