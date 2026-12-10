
// // import React, { useState, useEffect } from 'react';
// // import { NavLink, useLocation } from 'react-router-dom';

// // const Navbar = () => {

// //   const [isScrolled, setIsScrolled] = useState(false);

// //   // Get the current route
// //   // using the uselocation to only change the something at some specific locatioin or path 
// //   const location = useLocation();

// //   // Check if the current page is Vision
// //   const isVisionPage = location.pathname === "/vision";

// //   // Handle scroll event
// //   useEffect(() => {

// //     const handleScroll = () => {
// //       setIsScrolled(window.scrollY > 50);
// //     };

// //     window.addEventListener("scroll", handleScroll);

// //     // Remove event listener
// //     return () => {
// //       window.removeEventListener("scroll", handleScroll);
// //     };

// //   }, []);

// //   return (

// //     <nav
// //       className={`fixed top-0 left-0 w-full z-[999] transition-all duration-500
// //         ${
// //           isVisionPage
// //             ? "bg-[#1D2433]"
// //             : isScrolled
// //               ? "bg-[#3B301F]/95  shadow-lg"
// //               : "bg-[#bdbdbd59]"
// //         }`}
// //     >

// //       <div className="w-full min-h-[80px] px-6 lg:px-11 flex items-center justify-between">

// //         {/* Logo */}
// //         <div>
// //           <img
// //             src="https://lundary.vercel.app/companylogo.png"
// //             alt="Akoya logo"
// //             className="w-[6.25rem] h-[3.125rem] object-contain"
// //           />
// //         </div>

// //         {/* Navigation Links */}
// //         <div className="hidden lg:flex items-center gap-5">

// //           <NavLink to="/" className="text-white text-md font-semibold hover:scale-105 transition">
// //             HOME
// //           </NavLink>

// //           <NavLink to="/services" className="text-white text-md font-semibold hover:scale-105 transition">
// //             SERVICES
// //           </NavLink>

// //           <NavLink to="/about" className="text-white text-md font-semibold hover:scale-105 transition">
// //             ABOUT
// //           </NavLink>

// //           <NavLink to="/vision" className="text-white text-md font-semibold hover:scale-105 transition">
// //             VISION & MISSION
// //           </NavLink>

// //           <NavLink to="/contact" className="text-white text-md font-semibold hover:scale-105 transition">
// //             CONTACT
// //           </NavLink>

// //         </div>

// //         {/* Action Buttons */}
// //         <div className="hidden lg:flex items-center gap-2">

// //           <button className="border border-[#dcb52e] rounded-full px-4 py-2 text-white font-semibold hover:bg-[#dcb52e] transition">
// //             العربية
// //           </button>

// //           <NavLink
// //             to="/login"
// //             className="border border-[#dcb52e] rounded-full px-4 py-2 text-white hover:bg-[#dcb52e] transition"
// //           >
// //             Client Login
// //           </NavLink>

// //           <NavLink
// //             to="/booking"
// //             className="bg-[#dfb72f] rounded-full px-4 py-2 text-black font-medium hover:bg-[#c9a324] transition shadow-lg"
// //           >
// //             Book Now
// //           </NavLink>

// //         </div>

// //       </div>

// //     </nav>

// //   );
// // };

// // export default Navbar;





// import React, { useState, useEffect } from 'react';
// import { NavLink, useLocation } from 'react-router-dom';

// const Navbar = () => {

//   const [isScrolled, setIsScrolled] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);

//   // Get current route
//   const location = useLocation();

//   // Check if current page is Vision
//   const isVisionPage = location.pathname === "/vision";

//   // Navigation links
//   const navLinks = [
//     { name: "Home", path: "/" },
//     { name: "Services", path: "/services" },
//     { name: "About", path: "/about" },
//     { name: "Vision & Mission", path: "/vision" },
//     { name: "Contact", path: "/contact" }
//   ];

//   // Handle scroll event
//   useEffect(() => {

//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };

//     window.addEventListener("scroll", handleScroll);

//     // Remove event listener
//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };

//   }, []);

//   // Close menu when route changes
//   useEffect(() => {
//     setMenuOpen(false);
//   }, [location.pathname]);


//   return (

//     <>

//       {/* ================= NAVBAR ================= */}

//       <nav
//         className={`fixed top-0 left-0 w-full z-[999] transition-all duration-500
//           ${
//             isVisionPage
//               ? "bg-[#1D2433]"
//               : isScrolled
//                 ? "bg-[#3B301F]/95 shadow-lg"
//                 : "bg-[#bdbdbd59]"
//           }`}
//       >

//         <div className="w-full min-h-[80px] px-6 lg:px-11 flex items-center justify-between">

//           {/* Logo */}
//           <div>
//             <img
//               src="https://lundary.vercel.app/companylogo.png"
//               alt="Akoya logo"
//               className="w-[6.25rem] h-[3.125rem] object-contain"
//             />
//           </div>


//           {/* Desktop Navigation Links */}
//           <div className="hidden lg:flex items-center gap-5">

//             <NavLink to="/" className="text-white text-md font-semibold hover:scale-105 transition">
//               HOME
//             </NavLink>

//             <NavLink to="/services" className="text-white text-md font-semibold hover:scale-105 transition">
//               SERVICES
//             </NavLink>

//             <NavLink to="/about" className="text-white text-md font-semibold hover:scale-105 transition">
//               ABOUT
//             </NavLink>

//             <NavLink to="/vision" className="text-white text-md font-semibold hover:scale-105 transition">
//               VISION & MISSION
//             </NavLink>

//             <NavLink to="/contact" className="text-white text-md font-semibold hover:scale-105 transition">
//               CONTACT
//             </NavLink>

//           </div>


//           {/* Desktop Action Buttons */}
//           <div className="hidden lg:flex items-center gap-2">

//             <button className="border border-[#dcb52e] rounded-full px-4 py-2 text-white font-semibold hover:bg-[#dcb52e] transition">
//               العربية
//             </button>

//             <NavLink
//               to="/login"
//               className="border border-[#dcb52e] rounded-full px-4 py-2 text-white hover:bg-[#dcb52e] transition"
//             >
//               Client Login
//             </NavLink>

//             <NavLink
//               to="/booking"
//               className="bg-[#dfb72f] rounded-full px-4 py-2 text-black font-medium hover:bg-[#c9a324] transition shadow-lg"
//             >
//               Book Now
//             </NavLink>

//           </div>


//           {/* Mobile Hamburger Button */}
//           <button
//             onClick={() => setMenuOpen(true)}
//             className="lg:hidden text-white"
//             aria-label="Open navigation menu"
//             aria-expanded={menuOpen}
//           >

//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               fill="none"
//               viewBox="0 0 24 24"
//               strokeWidth={2}
//               stroke="currentColor"
//               className="w-8 h-8"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M4 6h16M4 12h16M4 18h16"
//               />
//             </svg>

//           </button>

//         </div>

//       </nav>


//       {/* ================= MOBILE FULL SCREEN MENU ================= */}

//       <div
//         className={`lg:hidden fixed inset-0 z-[1000]
//           bg-[#bdbdbd]/90 backdrop-blur-md
//           transition-all duration-500
//           ${
//             menuOpen
//               ? "opacity-100 visible"
//               : "opacity-0 invisible"
//           }`}
//       >

//         {/* Mobile Header */}
//         <div className="flex items-center justify-between px-6 sm:px-10 h-[90px]">

//           {/* Logo */}
//           <img
//             src="https://lundary.vercel.app/companylogo.png"
//             alt="Akoya logo"
//             className="w-[7.5rem] h-[3.75rem] object-contain"
//           />


//           {/* Close Button */}
//           <button
//             onClick={() => setMenuOpen(false)}
//             className="text-white hover:text-[#dfb72f] transition"
//             aria-label="Close navigation menu"
//           >

//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               fill="none"
//               viewBox="0 0 24 24"
//               strokeWidth={2}
//               stroke="currentColor"
//               className="w-8 h-8"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M6 18L18 6M6 6l12 12"
//               />
//             </svg>

//           </button>

//         </div>


//         {/* Dark Rounded Menu Panel */}
//         <div
//           className="absolute top-[5.8rem] bottom-3 left-[4%] right-[4%]
//             rounded-2xl
//             bg-gradient-to-r from-[#252525]/95 to-[#555555]/95
//             backdrop-blur-xl
//             shadow-2xl
//             overflow-y-auto overflow-x-hidden
//             px-4 sm:px-6 py-5 sm:py-6"
//         >

//           {/* Navigation Links */}
//           <div className="flex flex-col gap-2">

//             {navLinks.map((link) => (

//               <NavLink
//                 key={link.path}
//                 to={link.path}
//                 end={link.path === "/"}
//                 className={({ isActive }) => `
//                   flex items-center justify-between
//                   w-full min-w-0 rounded-xl
//                   px-4 py-3
//                   text-white text-base sm:text-lg font-semibold
//                   transition-all duration-300
//                   ${
//                     isActive
//                       ? "bg-[#D9AF2E]/15 text-[#F2CE48]"
//                       : "hover:bg-[#D9AF2E]/15 hover:text-[#F2CE48]"
//                   }
//                 `}
//               >

//                 {({ isActive }) => (
//                   <>

//                     <span>{link.name}</span>

//                     {isActive && (
//                       <span className="text-[#D9AF2E] text-xl">
//                         →
//                       </span>
//                     )}

//                   </>
//                 )}

//               </NavLink>

//             ))}

//           </div>


//           {/* Divider */}
//           <div className="my-5 mx-2 border-t border-[#D9AF2E]/30"></div>


//           {/* Mobile Action Buttons */}
//           <div className="flex flex-col gap-3">


//             {/* Client Login */}
//             <NavLink
//               to="/login"
//               className="w-full min-h-[3.25rem] flex items-center justify-center
//                 rounded-xl border-2 border-[#D9AF2E]/60
//                 px-3 py-2
//                 text-white text-base font-semibold
//                 hover:bg-[#D9AF2E]/15 transition"
//             >
//               Client Login
//             </NavLink>


//             {/* Book Now */}
//             <NavLink
//               to="/booking"
//               className="w-full min-h-[3.25rem] flex items-center justify-center
//                 rounded-xl bg-gradient-to-r from-[#D9AF2E] to-[#F5D33F]
//                 px-3 py-2
//                 text-black text-base font-bold
//                 hover:brightness-110 transition shadow-lg"
//             >
//               Book Now
//             </NavLink>


//             {/* Arabic Button */}
//             <button
//               className="w-full min-h-[3.25rem] flex items-center justify-center
//                 rounded-xl border-2 border-[#D9AF2E]/60
//                 px-3 py-2
//                 text-white text-base font-semibold
//                 hover:bg-[#D9AF2E]/15 transition"
//             >
//               العربية
//             </button>

//           </div>

//         </div>

//       </div>

//     </>

//   );

// };

// export default Navbar;











// updated code 
import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next'; // 1. Import useTranslation

const Navbar = () => {
  const { t, i18n } = useTranslation('navbar'); // 2. Initialize translation hook

  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Get current route
  const location = useLocation();

  // Check if current page is Vision
  const isVisionPage = location.pathname === "/vision";

  // 3. Language Toggle Function
  // try to under stand what it does
  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';

    i18n.changeLanguage(newLang);
  };

  // Navigation links (Updated to use t())
  const navLinks = [
    { name: t('nav_home'), path: "/" },
    { name: t('nav_services'), path: "/services" },
    { name: t('nav_about'), path: "/about" },
    { name: t('nav_vision'), path: "/vision" },
    { name: t('nav_contact'), path: "/contact" }
  ];

  // Handle scroll event
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);


  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav
        className={`fixed top-0 left-0 w-full z-[999] transition-all duration-500
          ${isVisionPage
            ? "bg-[#1D2433]"
            : isScrolled
              ? "bg-[#3B301F]/95 shadow-lg"
              : "bg-[#bdbdbd59]"
          }`}
      >
        <div className="w-full min-h-[80px] px-6 lg:px-11 flex items-center justify-between">

          {/* Logo */}
          <div>
            <img
              src="https://lundary.vercel.app/companylogo.png"
              alt="Akoya logo"
              className="w-[6.25rem] h-[3.125rem] object-contain"
            />
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-5">
            <NavLink to="/" className="text-white text-md font-semibold hover:scale-105 transition">
              {t('nav_home')}
            </NavLink>
            <NavLink to="/services" className="text-white text-md font-semibold hover:scale-105 transition">
              {t('nav_services')}
            </NavLink>
            <NavLink to="/about" className="text-white text-md font-semibold hover:scale-105 transition">
              {t('nav_about')}
            </NavLink>
            <NavLink to="/vision" className="text-white text-md font-semibold hover:scale-105 transition">
              {t('nav_vision')}
            </NavLink>
            <NavLink to="/contact" className="text-white text-md font-semibold hover:scale-105 transition">
              {t('nav_contact')}
            </NavLink>
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-2">

            {/* Desktop Arabic Button */}
            <button
              onClick={toggleLanguage}
              className="border border-[#dcb52e] rounded-full px-4 py-2 text-white font-semibold hover:bg-[#dcb52e] transition"
            >
              {t('lang_btn')}
            </button>

            <NavLink
              to="/login"
              className="border border-[#dcb52e] rounded-full px-4 py-2 text-white hover:bg-[#dcb52e] transition"
            >
              {t('nav_login')}
            </NavLink>

            <NavLink
              to="/booking"
              className="bg-[#dfb72f] rounded-full px-4 py-2 text-black font-medium hover:bg-[#c9a324] transition shadow-lg"
            >
              {t('nav_book')}
            </NavLink>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="lg:hidden text-white"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-8 h-8"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* ================= MOBILE FULL SCREEN MENU ================= */}
      <div
        className={`lg:hidden fixed inset-0 z-[1000]
          bg-[#bdbdbd]/90 backdrop-blur-md
          transition-all duration-500
          ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
      >
        {/* Mobile Header */}
        <div className="flex items-center justify-between px-6 sm:px-10 h-[90px]">
          <img
            src="https://lundary.vercel.app/companylogo.png"
            alt="Akoya logo"
            className="w-[7.5rem] h-[3.75rem] object-contain"
          />

          <button
            onClick={() => setMenuOpen(false)}
            className="text-white hover:text-[#dfb72f] transition"
            aria-label="Close navigation menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-8 h-8"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Dark Rounded Menu Panel */}
        <div
          className="absolute top-[5.8rem] bottom-3 left-[4%] right-[4%]
            rounded-2xl bg-gradient-to-r from-[#252525]/95 to-[#555555]/95
            backdrop-blur-xl shadow-2xl overflow-y-auto overflow-x-hidden
            px-4 sm:px-6 py-5 sm:py-6"
        >
          {/* Navigation Links */}
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) => `
                  flex items-center justify-between
                  w-full min-w-0 rounded-xl
                  px-4 py-3
                  text-white text-base sm:text-lg font-semibold
                  transition-all duration-300
                  ${isActive ? "bg-[#D9AF2E]/15 text-[#F2CE48]" : "hover:bg-[#D9AF2E]/15 hover:text-[#F2CE48]"}
                `}
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>
                    {isActive && (
                      /* Added rtl:rotate-180 so the arrow points left in Arabic */
                      <span className="text-[#D9AF2E] text-xl rtl:rotate-180">
                        →
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="my-5 mx-2 border-t border-[#D9AF2E]/30"></div>

          {/* Mobile Action Buttons */}
          <div className="flex flex-col gap-3">
            <NavLink
              to="/login"
              className="w-full min-h-[3.25rem] flex items-center justify-center
                rounded-xl border-2 border-[#D9AF2E]/60 px-3 py-2
                text-white text-base font-semibold hover:bg-[#D9AF2E]/15 transition"
            >
              {t('nav_login')}
            </NavLink>

            <NavLink
              to="/booking"
              className="w-full min-h-[3.25rem] flex items-center justify-center
                rounded-xl bg-gradient-to-r from-[#D9AF2E] to-[#F5D33F] px-3 py-2
                text-black text-base font-bold hover:brightness-110 transition shadow-lg"
            >
              {t('nav_book')}
            </NavLink>

            {/* Mobile Arabic Button */}
            <button
              onClick={toggleLanguage}
              className="w-full min-h-[3.25rem] flex items-center justify-center
                rounded-xl border-2 border-[#D9AF2E]/60 px-3 py-2
                text-white text-base font-semibold hover:bg-[#D9AF2E]/15 transition"
            >
              {t('lang_btn')}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;