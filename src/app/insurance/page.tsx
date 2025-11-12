"use client";

import Page from "@/component/Page";
import Image from "next/image";
import React from "react";
import Company_1 from "../../../public/company_1.png";
import Company_2 from "../../../public/company_2.png";
import Company_3 from "../../../public/company_3.png";
import Company_4 from "../../../public/company_4.png";
import Company_5 from "../../../public/company_5.png";
import Company_6 from "../../../public/company_6.png";
import Footer from "@/component/Footer";
import { ArrowDown } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Button from "@/component/Button";

const page = () => {
  return (
    <Page>
      {/* Header */}
      <div className="flex flex-col items-center justify-center my-8 px-4 sm:px-8">
        <h3 className="font-poppins text-[28px] sm:text-[36px] text-center lg:text-[42px] font-semibold text-black leading-snug">
          Committed to convenience <br /> and cost-effectiveness
        </h3>
        <p className="font-poppins text-sm sm:text-base lg:text-[16px] text-center text-[#707070] font-light mt-4 max-w-3xl">
          At Lincoln Reference Laboratory, we offer reliable, technology-driven
          testing services for individuals and healthcare providers in the
          community.
        </p>
      </div>

      {/* Carousel */}
      <div className="w-full px-4 sm:px-8 lg:px-16">
        <Swiper
          modules={[Autoplay]}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          spaceBetween={20}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 6 },
          }}
          className="py-4"
        >
          {[
            Company_1,
            Company_4,
            Company_3,
            Company_5,
            Company_2,
            Company_6,
            Company_1,
            Company_4,
            Company_3,
            Company_5,
            Company_2,
            Company_6,
          ].map((logo, index) => (
            <SwiperSlide
              key={index}
              className="flex justify-center items-center h-[120px]"
            >
              <Image
                src={logo}
                alt={`Company ${index + 1}`}
                width={100}
                height={100}
                className="object-contain w-auto h-[80px]"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Paragraph Below Carousel */}
      <div className="flex flex-col items-center justify-center my-8 px-4 sm:px-8">
        <p className="font-poppins text-sm sm:text-base lg:text-[16px] text-center text-[#707070] font-light mt-4 max-w-3xl">
          At Lincoln Reference Laboratory, we offer reliable, technology-driven
          testing services for individuals and healthcare providers in the
          community.
        </p>
      </div>

      {/* Insurance List */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12 px-4 sm:px-8 lg:px-16">
        <ul className="list-disc list-inside flex flex-col gap-3 text-sm sm:text-[16px] text-[#575757] font-semibold">
          <li>1199 FUND OFFICE (NO COVID-RELATED EMPLOYEES)</li>
          <li>ACPN</li>
          <li>AETNA</li>
          <li>AETNA MEDICARE</li>
          <li>AMERICAN CHOICE HEALTHCARE’S ACO REACH</li>
        </ul>
        <ul className="list-disc list-inside flex flex-col gap-3 text-sm sm:text-[16px] text-[#575757] font-semibold">
          <li>ANCILLARY (at Healthsmart)</li>
          <li>BCBS FEDERAL</li>
          <li>BCBS HORIZON OF NJ – PPO ONLY PRODUCT</li>
          <li>BCBS NY – PPO ONLY PRODUCT</li>
          <li>BCBS OF CONNECTICUT – PPO ONLY PRODUCT</li>
        </ul>
      </section>

      {/* CTA Button */}
      <div className="mt-12 flex w-full justify-center">
        <Button className="w-max">
          <ArrowDown /> Explore More Insurances
        </Button>
      </div>

      <Footer />
    </Page>
  );
};

export default page;
