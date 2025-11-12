"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import StarRating from "@/component/Rating";
import Doctor_1 from "../../../public/doctor_1.png";
import Doctor_2 from "../../../public/doctor_2.png";
import Doctor_3 from "../../../public/doctor_3.png";
import Doctor_4 from "../../../public/doctor_4.png";
import Doctor_5 from "../../../public/doctor_5.png";
import Doctor_6 from "../../../public/doctor_6.png";

const Testimonial = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      profile: Doctor_1,
      name: "Parthiban",
      description: `Last week I was here for COVID test. The place was neat and clean.  Priya was so professional. Thanks Priya madam 🙌`,
      rating: 5,
    },
    {
      profile: Doctor_2,
      name: "Rahul Mantri",
      description: `I was there last week for the covid test. Miss Priya was friendly and thoughtful. She Explained about the test, the expectation, what to do while waiting for the result.I  left from there feeling relaxed and informed. Thanks Priya for this positive experience. Well done!`,
      rating: 5,
    },
    {
      profile: Doctor_3,
      name: "Nayee Maulik",
      description: `I don't leave review normally but they really deserve a great review for going above and beyond to make my parents feel comfortable. All the staff members technical as well as administrative were so nice, helpful and sweet. Customer service was extremely prompt and very knowledgeable.`,
      rating: 5,
    },
    {
      profile: Doctor_4,
      name: "Kavi Physio",
      description: `week before i came here for covid test priya mam handle me very well nd she is so polite thank you mam for you are excellent service keep going.`,
      rating: 5,
    },
    {
      profile: Doctor_5,
      name: "Naseer Alwadi",
      description: `Nice ,cooperative and extremely friendly helpful staff
Accurate and reasonable time results
Quick response
Recommend to go there
Greatful and many thanks from me and my family to Carmen for her help`,
      rating: 5,
    },
    {
      profile: Doctor_6,
      name: "Anthony DeJesus",
      description: `Very helpful, answered all of my questions regarding testing.`,
      rating: 5,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const getCirclePosition = (index: number) => {
    // Responsive radius based on screen size
    const radiusVW =
      typeof window !== "undefined"
        ? window.innerWidth < 640
          ? 42 // Larger radius for mobile
          : window.innerWidth < 1024
          ? 38
          : 34
        : 34;

    const radiusVH =
      typeof window !== "undefined"
        ? window.innerHeight < 600
          ? 42 // Larger vertical radius for short screens
          : window.innerHeight < 800
          ? 38
          : 34
        : 34;

    const angle = (index / testimonials.length) * 2 * Math.PI;
    const x = radiusVW * Math.cos(angle);
    const y = radiusVH * Math.sin(angle);
    return { x, y };
  };

  return (
    <section className="min-h-screen w-full flex justify-center items-center relative py-8 sm:py-0">
      <div className="bubbles" />
      <div className="absolute max-w-[1920px] mx-auto inset-0 w-screen left-1/2 translate-x-[-50%] h-full z-0">
        <div
          className="w-screen max-w-[1920px] mx-auto h-full bg-cover bg-center opacity-50"
          style={{ backgroundImage: 'url("/bubbles.png")' }}
        />
      </div>

      {/* Profile Images in Circle */}
      {testimonials.map((testimonial, index) => {
        const position = getCirclePosition(index);
        return (
          <div
            key={index}
            className="absolute transition-all duration-500 cursor-pointer z-20"
            style={{
              transform: `translate(calc(-50% + ${position.x?.toFixed(
                0
              )}vw), calc(-50% + ${position.y?.toFixed(0)}vh))`,
              left: "50%",
              top: "50%",
            }}
            onClick={() => setActiveIndex(index)}
          >
            <div className="relative">
              <Image
                src={testimonial.profile}
                alt={testimonial.name}
                className="rounded-full object-contain w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 lg:w-36 lg:h-36 border-4 border-white shadow-lg hover:scale-110 transition-transform mix-blend-multiply"
                priority
              />
            </div>
          </div>
        );
      })}

      {/* Testimonial Content */}
      <div className="flex flex-col items-center justify-center w-[70%] md:w-[70%] lg:w-[60%] text-center z-30 relative px-4 sm:px-8  rounded-2xl py-6 sm:py-8 md:py-12 mx-4">
        <blockquote className="text-sm sm:text-base md:text-lg lg:text-xl font-poppins mb-4 sm:mb-6 md:mb-8 leading-relaxed">
          &quot;{testimonials[activeIndex].description}&quot;
        </blockquote>
        <h4 className="font-semibold font-poppins text-lg sm:text-xl md:text-2xl text-[#154565] mb-1 sm:mb-2">
          {testimonials[activeIndex].name}
        </h4>
        <StarRating rating={testimonials[activeIndex].rating} />
      </div>
    </section>
  );
};

export default Testimonial;
