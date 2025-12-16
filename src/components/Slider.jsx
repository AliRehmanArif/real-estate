import React, { useRef, useState } from "react";
import Slider from "react-slick";
import { projectsData, assets } from "../assets/assets";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const SliderCard = () => {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = projectsData.length;
  const slidesToShow = 3.5;
  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow,
    slidesToScroll: 1,
    centerMode: false,
    beforeChange: (oldIndex, newIndex) => setCurrentSlide(newIndex),
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2.5 } },
      { breakpoint: 640, settings: { slidesToShow: 1.2 } },
    ],
  };
  // ✅ Check if arrows should be disabled
  const isPrevDisabled = currentSlide === 0;
  const isNextDisabled = currentSlide >= totalSlides - slidesToShow;
  // ✅ Custom control functions
  const nextProject = () => {
    if (!isNextDisabled) sliderRef.current.slickNext();
  };
  const prevProject = () => {
    if (!isPrevDisabled) sliderRef.current.slickPrev();
  };
  return (
    <div className="w-full px-4 py-8">
      {/* 🔘 Custom navigation buttons */}
      <div className="flex justify-end mb-8 items-center">
        <button
          onClick={prevProject}
          // disabled={isPrevDisabled}
          className={`bg-gray-200 p-3 mr-2 rounded transition ${
            isPrevDisabled
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-gray-300"
          }`}
          aria-label="Previous Project"
        >
          <img src={assets.left_arrow} alt="Previous" className="w-5 h-5" />
        </button>
        <button
          onClick={nextProject}
          // disabled={isNextDisabled}
          className={`bg-gray-200 p-3 rounded transition ${
            isNextDisabled
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-gray-300"
          }`}
          aria-label="Next Project"
        >
          <img src={assets.right_arrow} alt="Next" className="w-5 h-5" />
        </button>
      </div>
      {/* 🧩 The Slider itself */}
      <div className="overflow-hidden pr-2 -ml-8">
        <Slider ref={sliderRef} {...settings}>
          {projectsData.map((project, index) => (
            <div key={index} className="px-3">
              <div className="relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto mb-14 rounded-2xl shadow-md"
                />
                <div className="absolute left-0 right-0 bottom-5 flex justify-center">
                  <div className="inline-block bg-white w-3/4 px-4 py-2 shadow-lg rounded-full text-center">
                    <h2 className="text-lg font-semibold text-gray-800">
                      {project.title}
                    </h2>
                    <p className="text-gray-500 text-sm">
                      {project.price} <span> | </span> {project.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default SliderCard;
