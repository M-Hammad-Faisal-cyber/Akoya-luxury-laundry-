import React from 'react'    ;
import { useNavigate } from 'react-router-dom';
import Signature from '../components/home/Signature';
import WashExperience from '../components/home/WashExperience';
import AkoyaClub from '../components/home/AkoyaClub';
import AkoyaLogo from '../components/common/AkoyaLogo';
import HowItWorks from '../components/home/HowItWorks';
import HomeHeroSlider from '../components/home/HomeHeroSlider';
import SignatureFragrances from '../components/home/SignatureFragrances';
import PackagingOptions from '../components/home/PackagingOptions';


const Home = () => {
  const navigate = useNavigate();

  // Handle Add buttons
  const handleAdd = (fragrance) => {

    navigate("/booking", {
      state: {
        selectedFragrance: fragrance
      }
    });
    
  }

    return (
      <div>

        <HomeHeroSlider />
        <Signature />
        <WashExperience />
        <SignatureFragrances onAdd={handleAdd} />
        <PackagingOptions />
        <HowItWorks />
        <AkoyaClub />
        <AkoyaLogo />

      </div>
    )
  }

  export default Home
