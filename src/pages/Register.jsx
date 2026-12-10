import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import lock from '../assets/lock.svg';
import envelope from '../assets/envelope.svg';
import phone from '../assets/phone.svg';
import user from '../assets/user.svg';
import check from '../assets/check.svg';
import AkoyaLogo from "../components/common/AkoyaLogo";
import { useTranslation } from "react-i18next";

const Register = () => {
  const {t} = useTranslation('register')
  const [Form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm_password: "",
    ph_number: "",
  });

  const [Iagree, setIAgree] = useState(false);


  const handleSubmit = (e) => {

    e.preventDefault();

    // condition to check of both thr passwords match or not 

    if (Form.password !== Form.confirm_password) {
      alert("Your Given passwords doesn't match ")
      return;
    }

    // checking the agree state
    if (!Iagree) {
      alert("Please agree to the terms and conditions")
      return;

    }

    // object of the create data 
    // not storing the password and confirm password in local storage 
    const CreateAccountData = {
      name: Form.name,
      email: Form.email,
      ph_number: Form.ph_number,
      agreedToTerms: Iagree,
    };

    localStorage.setItem("UserAccountData", JSON.stringify(CreateAccountData));

    setForm({
      name: "",
      email: "",
      password: "",
      confirm_password: "",
      ph_number: "",
    });

    setIAgree(false);

    let result = localStorage.getItem("UserAccountData");
    console.log(JSON.parse(result))

  };

  return (
    <div className="min-h-screen bg-[#e6deab36] flex items-center justify-center px-4 py-8">

      {/* for the login card that appear on the page */}
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl">

        <div className="bg-[#1d1d1d] px-6 py-5 text-center">

          <h1 className="font-light text-xl   text-[#e6b51e]">
            {t("register_title")}
          </h1>

          <div className="mt-1 h-px bg-gradient-to-r from-transparent via-[#b58b24] to-transparent" />

          <p className="mt-2 text-white text-md">
            {t("register_subtitle")}
          </p>

        </div>

        <div className="px-2 py-6 sm:px-11 sm:py-12">
          <form onSubmit={handleSubmit} className="space-y-1">

            {/* Full name form/Field  */}
            <div className="mb-4">
              <label htmlFor="Fullname" className="mb-2 block font-semibold text-[#263348]">
                {t("name_h")}
              </label>

              <div className="flex items-center gap-2 rounded-xl border border-gray-300 px-3 py-3 focus-within:border-[#d5aa22] focus-within:ring-2 focus-within:ring-[#d5aa22]/20">

                <img src={user} alt="user image svg" />

                <input
                  id="fullname"
                  type="text"
                  placeholder={t("name_p")}
                  value={Form.name}
                  onChange={(e) => { setForm({ ...Form, name: e.target.value }) }}
                  required
                  className="w-full outline-none text-gray-700 placeholder:text-gray-400"
                />

              </div>
            </div>

            {/* Email form/Field  */}
            <div className="mb-4">
              <label htmlFor="email" className="mb-2 block font-semibold text-[#263348]">
                {t("email_h")}
              </label>

              <div className="flex items-center gap-2 rounded-xl border border-gray-300 px-3 py-3 focus-within:border-[#d5aa22] focus-within:ring-2 focus-within:ring-[#d5aa22]/20">

                <img src={envelope} alt="envelope img" />

                <input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={Form.email}
                  onChange={(e) => { setForm({ ...Form, email: e.target.value }) }}
                  required
                  className="w-full outline-none text-gray-700 placeholder:text-gray-400"
                />

              </div>
            </div>

            {/* password form/field */}
            <div className="mb-4">
              <label htmlFor="password" className="mb-2 block font-semibold text-[#263348]">
                {t("pass_h")}
              </label>

              <div className="flex items-center gap-4 rounded-xl border border-gray-300 px-3 py-3 focus-within:border-[#d5aa22] focus-within:ring-2 focus-within:ring-[#d5aa22]/20">

                <img src={lock} alt="lock svg" />

                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={Form.password}
                  onChange={(e) => { setForm({ ...Form, password: e.target.value }) }}
                  required
                  className="w-full outline-none text-gray-700 placeholder:text-gray-400"
                />

              </div>
            </div>

            {/*  confirm password form/field */}
            <div className="mb-4">
              <label htmlFor="confirm_password" className="mb-2 block font-semibold text-[#263348]">
                {t("c_pass")}
              </label>

              <div className="flex items-center gap-4 rounded-xl border border-gray-300 px-3 py-3 focus-within:border-[#d5aa22] focus-within:ring-2 focus-within:ring-[#d5aa22]/20">

                <img src={check} alt="confirm password svg" />

                <input
                  id="confirm_password"
                  type="password"
                  placeholder="••••••••"
                  value={Form.confirm_password}
                  onChange={(e) => { setForm({ ...Form, confirm_password: e.target.value }) }}
                  required
                  className="w-full outline-none text-gray-700 placeholder:text-gray-400"
                />

              </div>
            </div>

            {/* number form/field */}
            <div className="mb-4">
              <label htmlFor="ph_number" className="mb-2 block font-semibold text-[#263348]">
                {t("w_number")}
              </label>

              <div className="flex items-center gap-4 rounded-xl border border-gray-300 px-3 py-3 focus-within:border-[#d5aa22] focus-within:ring-2 focus-within:ring-[#d5aa22]/20">

                <img src={phone} alt="phone svg" />

                <input
                  id="ph_number"
                  type="tel"
                  placeholder="+123456789"
                  value={Form.ph_number}
                  onChange={(e) => { setForm({ ...Form, ph_number: e.target.value }) }}
                  required
                  className="w-full outline-none text-gray-700 placeholder:text-gray-400"
                />

              </div>
              <small className="text-sm font-light text-[#263348]">
                {t("w_para")}
              </small>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">

              <label className="flex cursor-pointer items-center gap-3 text-[#263348]">
                <input
                  id="remember"
                  type="checkbox"
                  checked={Iagree}
                  onChange={(e) => setIAgree(e.target.checked)}
                  className="h-5 w-5 "
                />
                {t("agree")} <span className="text-[#d6a716] hover:underline">{t("terms")}</span>
              </label>


            </div>

            {/* button to create an account  */}
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#d5ad32] to-[#f4c52c] mt-1 py-3 font-semibold text-white shadow-md transition duration-300 hover:brightness-105 hover:shadow-lg active:scale-[0.99]">
              {t("acc_button")}
            </button>
          </form>


          {/* lower area where i you the Navlink to perform routing */}
          <div className="mt-6 text-center">

            <p className="text-[#263348]">
              {t("have_account")}{" "}
              <NavLink
                to="/login"
                className="font-semibold text-[#d6a716] hover:text-[#a77e0b]"
              >
                {t("signin")}
              </NavLink>
            </p>

          </div>

        </div>
      </div>


      <AkoyaLogo />
    </div>



  );
};

export default Register



