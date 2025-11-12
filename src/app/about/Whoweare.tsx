import Image from "next/image";
import React from "react";
import AboutGirl from "../../../public/about_paramount-girl.png";

const Whoweare = () => {
  return (
    <section className="flex flex-col lg:flex-row w-full gap-6 py-12 items-center">
      {/* Image */}
      <div className="w-full lg:w-1/2">
        <Image
          src={AboutGirl}
          alt="About Paramount Girl"
          className="w-full h-auto object-cover"
          priority
        />
      </div>

      {/* Text */}
      <div className="w-full lg:w-1/2 py-6 lg:py-12">
        <h3 className="font-poppins text-[#793146] font-semibold text-center lg:text-left text-3xl lg:text-4xl">
          Who We Are
        </h3>
        <p className="text-black leading-7 sm:leading-8 font-poppins text-center lg:text-left mt-4 text-sm sm:text-base">
          Paramount Diagnostic Lab is a trusted name in accurate, affordable,
          and timely diagnostic testing. With NABL-accredited technology and
          expert pathologists, we ensure precise results across pathology and
          radiology. From home sample collection to digital reports, we make
          healthcare easy and accessible. Your health is our highest priority —
          every test, every time. We serve individuals, doctors, and hospitals
          with integrity and speed. Driven by innovation and empathy, we bring
          lab-quality care to your doorstep.
        </p>
      </div>
    </section>
  );
};

export default Whoweare;
