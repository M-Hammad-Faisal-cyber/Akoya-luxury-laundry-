// src/i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// importing the files of translations 
import enNavbar from './local/en/navbar';
import arNavbar from './local/Ar/navbar';

import enFooter from './local/en/footer';
import arFooter from './local/Ar/footer';

import enhome from './local/en/home';
import arhome from './local/Ar/home';

import enabout from './local/en/about';
import arabout from './local/Ar/about';

import envision from './local/en/vision';
import arvision from './local/Ar/vision';

import encontact from './local/en/contact';
import arcontact from './local/Ar/contact';

import enlogin from './local/en/login' ;
import arlogin from './local/Ar/login' ;

import enregister from './local/en/register' ;
import arregister from './local/Ar/register' ;

import enservices from './local/en/services' ;
import arservices from './local/Ar/services' ;

import enbooking from './local/en/booking' ;
import arbooking from './local/Ar/booking' ;



const resources = {
  en: {
    navbar: enNavbar,
    footer: enFooter,
    home: enhome,
    about: enabout,
    vision: envision,
    contact: encontact,
    login :enlogin ,
    register : enregister ,
    services : enservices ,
    booking : enbooking ,
  },
  ar: {
    navbar: arNavbar,
    footer: arFooter,
    home: arhome,
    about: arabout,
    vision: arvision,
    contact: arcontact,
    login: arlogin ,
    register : arregister ,
    services : arservices , 
    booking : arbooking ,
  }
};

// i18n
//   .use(LanguageDetector)
//   .use(initReactI18next)
//   .init({
//     resources,
//     fallbackLng: 'en',
//     interpolation: {
//       escapeValue: false
//     }
//   });

// export default i18n;



i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    ns: ['navbar', 'footer', 'home', 'about', 'vision', 'contact' ,'login' , 'register' , 'services' , 'booking'],
    defaultNS: 'navbar',
    interpolation: {
      escapeValue: false
    }
  })
  .then(() => {

    // Function to update website direction
    const updateDirection = (language) => {
      document.documentElement.dir = i18n.dir(language);
      document.documentElement.lang = language;
    };

    // Set initial direction
    updateDirection(i18n.language);

    // Update direction whenever language changes
    i18n.on('languageChanged', updateDirection);

  });