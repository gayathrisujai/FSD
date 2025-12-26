import React from "react";
import CarPng from "../../assets/images/tata.png";

const About = () => {
  return (
    <div className="dark:bg-dark bg-slate-100 sm:min-h-[600px] sm:grid sm:place-items-center duration-300">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 place-items-center">
          <div data-aos="slide-right" data-aos-duration="1500">
            <img
              src={CarPng}
              alt=""
              className="sm:scale-125 sm:-translate-x-11 max-h-[300px] drop-shadow-[2px_10px_6px_rgba(0,0,0,0.50)]"
            />
          </div>
          <div>
            <div className="space-y-5 sm:p-16 pb-6">
              <h1
                data-aos="fade-up"
                className="text-3xl sm:text-4xl font-bold font-serif"
              >
                About us
              </h1>
              <p data-aos="fade-up" className="leading-8 tracking-wide">
               Our Driving Class Slot Booking App simplifies the process of reserving driving lessons by providing a user-friendly platform to select available slots with ease.                
              </p>
              <p data-aos="fade-up" className="leading-8 tracking-wide">
              Designed for convenience, the app allows users to browse, book, and manage their sessions all in one place. 
              </p>
              <p data-aos="fade-up">
              With a focus on accessibility and streamlined scheduling, we aim to make learning to drive more efficient and hassle-free.
              </p>
              {/* <button data-aos="fade-up" className="button-outline">
                Get Started
              </button> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
