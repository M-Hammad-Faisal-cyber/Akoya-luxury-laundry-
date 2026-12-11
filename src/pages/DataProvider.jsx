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
      img: yellow_location,
      text: "West Bay, Doha, Qatar",
    },
    {
      img: yellow_phone,
      text: "+974 3368 9993",
    },
    {
      img: yellow_envelope,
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

  // BOOKING DATA

  const bookingServices = [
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



  //   i have the four saperate arrays so sending them in the  footer 
  //  i am making them a new object
  const FooterData = {
    services,
    contactInfo,
    socialLinks,
    footerLinks,
  };

  const BookingData = {
    bookingServices,
    garments,
    packagingOptions,
  }

  return (
    <Data.Provider value={{FooterData , BookingData}}>
      {children}
    </Data.Provider>
  );
};

export default DataProvider;