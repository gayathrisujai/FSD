import React from "react";
import { FaCameraRetro, FaMap, FaMapSigns, FaPaypal } from "react-icons/fa";
import { GiNotebook, GiPayMoney } from "react-icons/gi";
import { SlNote } from "react-icons/sl";

const skillsData = [
  {
    name: "Convenient Scheduling",
    icon: (
      <GiNotebook className="text-5xl text-primary group-hover:text-black duration-300" />
    ),
    link: "#",
    description: "Book driving classes easily from the comfort of your home, anytime, anywhere.",
    aosDelay: "0",
  },
  {
    name: "Seamless Payments",
    icon: (
      <GiPayMoney className="text-5xl text-primary group-hover:text-black duration-300" />
    ),
    link: "#",
    description: "Pay securely within the app through multiple payment options for a hassle-free experience..",
    aosDelay: "500",
  },
  {
    name: "Experience Drivers",
    icon: (
      <SlNote className="text-5xl text-primary group-hover:text-black duration-500" />
    ),
    link: "#",
    description: "Our instructors are highly experienced drivers who bring years of hands-on knowledge and a commitment to safe, effective learning.",
    aosDelay: "1000",
  },
];
const Services = () => {
  return (
    <>
      <span id="about"></span>
      <div className="dark:bg-black dark:text-white py-14 sm:min-h-[600px] sm:grid sm:place-items-center">
        <div className="container">
          <div className="pb-12">
            <h1
              data-aos="fade-up"
              className="text-3xl font-semibold text-center sm:text-4xl font-serif"
            >
              Why Choose Us
            </h1>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {skillsData.map((skill) => (
              <div
                key={skill.name}
                data-aos="fade-up"
                data-aos-delay={skill.aosDelay}
                className="card text-center group space-y-3 sm:space-y-6 p-4 sm:py-16 bg-dark  hover:bg-primary duration-300 text-white hover:text-black rounded-lg"
              >
                <div className="grid place-items-center">{skill.icon}</div>
                <h1 className="text-2xl font-bold">{skill.name}</h1>
                <p>{skill.description}</p>
                <a className="inline-block text-lg font-semibold py-3 text-primary group-hover:text-black duration-300">
                 
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
