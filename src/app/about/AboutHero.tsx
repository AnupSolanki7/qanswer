import React from "react";

const AboutHero = () => {
  return (
    <section className="relative py-12">
      {/* Background Image */}
      <div className="absolute inset-0 w-screen left-1/2 translate-x-[-50%] h-full z-0">
        <div
          className="w-full h-full bg-cover bg-none md:bg-center"
          style={{ backgroundImage: 'url("/about_hero.png")' }}
        />
      </div>

      {/* Content */}
      <div className="z-10 block relative w-full md:max-w-1/2 py-28">
        <h3 className="font-poppins text-center md:text-left text-[#793146] font-semibold text-3xl  lg:text-4xl">
          About Paramount
        </h3>
        <p className="text-black leading-7 text-center md:text-left sm:leading-8 font-poppins mt-4 text-sm sm:text-base">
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

export default AboutHero;
