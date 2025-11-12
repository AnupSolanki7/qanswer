import Page from "@/component/Page";
import Image from "next/image";
import React from "react";
import section from "../../../public/Mask group.png";
import { ArrowDown, ArrowRightIcon } from "lucide-react";
import Footer from "@/component/Footer";
import Button from "@/component/Button";

const page = () => {
  const Services = [
    {
      title: "Molecular",
      description:
        "Advanced molecular testing for precise and early disease detection.",
      image: section,
    },
    {
      title: "Immunology",
      description:
        "Comprehensive immunological testing for accurate diagnosis and monitoring.",
      image: section,
    },
    {
      title: "Microbiology",
      description:
        "Cutting-edge microbiological testing for effective infection control.",
      image: section,
    },
    {
      title: "Pathology",
      description:
        "Expert pathology services for detailed tissue analysis and diagnosis.",
      image: section,
    },
    {
      title: "Genetics",
      description:
        "Genetic testing for personalized healthcare and disease risk assessment.",
      image: section,
    },
    {
      title: "Toxicology",
      description:
        "Reliable toxicology testing for substance detection and monitoring.",
      image: section,
    },
  ];

  return (
    <Page className="mt-16 px-4 sm:px-6 lg:px-[10%]">
      {/* Header Section */}
      <section className="flex justify-center text-center">
        <div className="max-w-screen-md">
          <h3 className="font-poppins font-semibold text-3xl sm:text-4xl lg:text-5xl text-[#154565]">
            Services
          </h3>
          <p className="font-poppins font-semibold text-xl sm:text-2xl mt-6 text-[#017143]">
            Committed to Accurate, High-Standard Diagnostics
          </p>
          <p className="text-[#707070] font-poppins font-light mt-2 px-2">
            At Lincoln Reference Laboratory, we offer reliable,
            technology-driven testing services for individuals and healthcare
            providers in the community.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {Services.map((service, index) => (
          <div
            key={index}
            className="rounded-2xl overflow-hidden group shadow-lg transition-all duration-300 hover:shadow-2xl"
          >
            <Image
              src={service.image}
              alt={service.title}
              className="w-full h-auto object-cover"
            />
            <div className="border border-[#B9B9B9] border-t-0 px-4 py-4 group-hover:bg-black transition-colors duration-300 rounded-b-2xl">
              <div className="flex flex-col gap-2">
                <p className="font-poppins text-xl font-semibold group-hover:text-white text-[#017143]">
                  {service.title}
                </p>
                <p className="font-poppins text-sm font-light group-hover:text-white text-[#707070]">
                  {service.description}
                </p>
              </div>
              <div className="w-12 cursor-pointer h-12 mt-4 rounded-full bg-[linear-gradient(180deg,_rgb(21,69,101),_rgb(121,49,70)_100%)] flex items-center justify-center group-hover:bg-white group-hover:bg-none transition">
                <ArrowRightIcon className="text-white group-hover:text-[#154565]" />
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* CTA Button */}
      <div className="mt-12 flex w-full justify-center">
        <Button className="w-max">
          <ArrowDown /> Explore More Services
        </Button>
      </div>
      <Footer/>
    </Page>
  );
};

export default page;
