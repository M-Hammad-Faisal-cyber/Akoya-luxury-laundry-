import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import lock from '../assets/lock.svg'
import envelope from '../assets/envelope.svg'
import AkoyaLogo from "../components/common/AkoyaLogo";
import { useTranslation } from "react-i18next";

const Login = () => {
  const{t} = useTranslation("login") ;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);


  const handleSubmit = (e) => {

    e.preventDefault();

    // getting the data into the object
    const loginData ={
      email,
      password,
      rememberMe,
    };

    // saving the login data into the lovcal storage 

    localStorage.setItem("loginData" , JSON.stringify(loginData));

    // and also displying the an alert massage 
    alert("login information saved successfully")

    // setting the fields to null or empty 
    setEmail("")
    setPassword("")
    setRememberMe(false)
    
  };

  return (
    <div className="min-h-screen bg-[#e6deab36] flex items-center justify-center px-4 py-8">

      {/* for the login card that appear on the page */}
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl">

        <div className="bg-[#1d1d1d] px-6 py-5 text-center">

          <h1 className="font-light text-xl   text-[#e6b51e]">
            {t("login_title")}
          </h1>

          <div className="mt-1 h-px bg-gradient-to-r from-transparent via-[#b58b24] to-transparent" />

          <p className="mt-2 text-white text-md">
             {t("login_subtitle")}
          </p>

        </div>

        <div className="px-2 py-6 sm:px-11 sm:py-12">
          <form onSubmit={handleSubmit} className="space-y-1">

            {/* Email form/Field  */}
            <div className="mb-4">
              <label htmlFor="email" className="mb-2 block font-semibold text-[#263348]">
                 {t("email_h")}
              </label>

              <div className="flex items-center gap-2 rounded-xl border border-gray-300 px-3 py-3 focus-within:border-[#d5aa22] focus-within:ring-2 focus-within:ring-[#d5aa22]/20">

                <img src={envelope} alt="envelope img" />

                <input
                  id ="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full outline-none text-gray-700 placeholder:text-gray-400"
                />

              </div>
            </div>

            {/* password form/field */}
            <div className="mb-4">
              <label  htmlFor="password" className="mb-2 block font-semibold text-[#263348]">
                 {t("pass_h")}
              </label>

              <div className="flex items-center gap-4 rounded-xl border border-gray-300 px-3 py-3 focus-within:border-[#d5aa22] focus-within:ring-2 focus-within:ring-[#d5aa22]/20">

                <img src={lock} alt="lock svg" />

                <input
                  id ="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full outline-none text-gray-700 placeholder:text-gray-400"
                />

              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">

              <label className="flex cursor-pointer items-center gap-3 text-[#263348]">
                <input
                  id= "remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-5 w-5 "
                />
                 {t("remember_me")}
              </label>

              <NavLink
                to="/forgot-password"
                className="font-medium text-[#d6a716] hover:text-[#a77e0b] transition"
              >
                {t("forgot_pass")}
              </NavLink>

            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#d5ad32] to-[#f4c52c] mt-1 py-3 font-semibold text-white shadow-md transition duration-300 hover:brightness-105 hover:shadow-lg active:scale-[0.99]"
            >
              {t("signin_button")}
            </button>
          </form>
          <div className="mt-9">

            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-gray-300" />
              <span className="whitespace-nowrap text-gray-500">
                 {t("lower_h")}
              </span>
              <div className="h-px flex-1 bg-gray-300" />
            </div>

            <div className="mt-8 text-center">
              <NavLink
                to="/register"
                className="text-lg font-semibold text-[#d6a716] transition hover:text-[#a77e0b]"
              >
                 {t("account")}
              </NavLink>
            </div>

          </div>

        </div>
      </div>


    <AkoyaLogo />
    </div>



  )
}

export default Login



