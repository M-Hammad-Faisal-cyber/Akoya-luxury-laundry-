import Data from "./Data";
import yellow_envelope from '../assets/yellow_envelope.svg';
import yellow_location from '../assets/yellow_location.svg';
import yellow_phone from '../assets/yellow_phone.svg'

const DataProvider = ({ children }) => {

  const services = [
    "Premium Laundry",
    "Dry Cleaning",
    "Steam Pressing",
    "Fragrance Infusion",
    "Couture Care",
    "VIP Club",
  ];

  const contactInfo = [
    {
      img : yellow_location ,
      text: "West Bay, Doha, Qatar",
    },
    {
      img : yellow_phone ,
      text: "+974 3368 9993",
    },
    {
      img :yellow_envelope ,
      text: "Akoyaluxurylaundry@gmail.com",
    },
  ];

  const socialLinks = [
    {
      name: "X",
      link: "#",
    },
    {
      name: "Instagram",
      link: "#",
    },
    {
      name: "Facebook",
      link: "#",
    },
  ];

  const footerLinks = [
    "Privacy Policy",
    "Terms of Service",
    "Sitemap",
  ];

//   i have the four saperate arrays so sending them in the  footer 
//  i am making them a new object
  const FooterData = {
    services,
    contactInfo,
    socialLinks,
    footerLinks,
  };

  return (
    <Data.Provider value={FooterData}>
      {children}
    </Data.Provider>
  );
};

export default DataProvider;