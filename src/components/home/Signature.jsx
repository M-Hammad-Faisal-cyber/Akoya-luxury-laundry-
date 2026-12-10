import React from 'react'
import { NavLink } from 'react-router-dom';
import Black_shirt from '../../assets/Black_shirt.svg';
import black_sparkles from '../../assets/black_sparkles.svg';
import b_thread_roll from '../../assets/b_thread_roll.svg';
import { useTranslation } from 'react-i18next';


const Signature = () => {

    const {t} = useTranslation('home')

    //  array of objects to dynamically use it 
    const signatureServices = [
        {
            id: 1,
            icon: black_sparkles,
            titleKey: "service1_title",
            descriptionKey: "service1_desc", 
            image: "https://lundary.vercel.app/home/platinumCare.jpg",
        },
        {
            id: 2,
            icon: Black_shirt,
            titleKey: "service2_title",
            descriptionKey: "service2_desc",
            image: "https://lundary.vercel.app/home/exectiveCollection.jpg",
        },
        {
            id: 3,
            icon: b_thread_roll,
            titleKey: "service3_title",
            descriptionKey: "service3_desc",
            image: "https://lundary.vercel.app/home/professionalCollection.jpg",
        },
    ]
    return ( 
        <section className="w-full bg-[#FAF8F5] py-20 px-5 md:px-10 lg:px-16">

            {/* Section Heading */}
            <div data-aos="fade-up"
                data-aos-delay="400"
                className="text-center mb-16">

                <h2 className="text-4xl md:text-5xl font-light text-[#222222]">
                    {t("Signature Lines")}
                </h2>

                <div className="flex items-center justify-center gap-5 mt-4">

                    <span className="w-10 md:w-20 h-[1px] bg-[#D6B43D]"></span>

                    <p className="text-[#D6B43D] text-sm md:text-lg font-semibold tracking-[3px]">
                        {t("THE AKOYA COLLECTION")}
                    </p>

                    <span className="w-12 md:w-20 h-[1px] bg-[#D6B43D]"></span>

                </div>
            </div>

            <div className="w-full max-w-6xl  mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6  ">

                {signatureServices.map((service) => (

                    <div
                        key={service.id}
                        data-aos="fade-up"
                        data-aos-delay="600"
                        className="relative h-[300px] sm:h-[320px] lg:h-[340px] w-full rounded-[20px] overflow-hidden  shadow-lg transition-transform duration-200 ease-in-out hover:-translate-y-3"
                    >

                        <img
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                            src={service.image} alt={service.title} />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10"></div>

                        <div className="relative z-10 h-full flex flex-col justify-end p-7 text-white">

                            <div className="w-16 h-16 rounded-full bg-[#DDBB35] flex items-center justify-center mb-2">
                                <img
                                    src={service.icon}
                                    alt={service.titleKey}
                                    className="w-8 h-8 object-contain"
                                />

                            </div>

                            <h3 className="text-xl md:text-2xl font-semibold mb-2">
                                {t(service.titleKey)}
                            </h3>

                            <p className="text-base leading-6 text-gray-100 mb-4 line-clamp-3">
                                {t(service.descriptionKey)}
                            </p>

                            <button className="w-fit bg-[#DDBB35] hover:bg-[#C7A32C] text-black font-small px-3 py-1 rounded-full transition duration-300 flex items-center gap-3">
                                {t("Discover")}
                                <span className="text-xl">›</span>
                            </button>
 
                        </div>
                    </div>

                ))}

            </div>

            <div className="flex justify-center mt-14">

                <NavLink to="/services">
                    <div
                        data-aos="fade-zoom-in"
                        data-aos-easing="ease-in-back"
                        data-aos-delay="300"
                        data-aos-offset="0"
                        className="flex items-center gap-2 border-2 border-[#222222] rounded-full px-4 py-2 text-md text-[#222222] transition-all duration-300 hover:bg-[#222222] hover:text-white">
                        {t("View All Collections")}
                        <span className="text-2xl"> →
                        </span>
                    </div>
                </NavLink>

            </div>
        </section>
    )
}

export default Signature
