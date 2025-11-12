import Footer from "@/component/Footer";
import Page from "@/component/Page";
import Image from "next/image";
import React from "react";
import Profile from "../../../public/profile.png";
import Contact_girl from "../../../public/contact_girl.png";
import TestimonialForm from "./TestimonialForm";

const page = () => {
  return (
    <Page>
      {/* Heading */}
      <section className="py-12 w-full flex justify-center items-center px-4 sm:px-6 lg:px-8">
        <span className="w-full md:w-2/3 text-center">
          <h3 className="font-poppins font-semibold text-3xl">Testimonial</h3>
          <p className="font-sora text-[#6C87AE] mt-2">
            Rumah sakit adalah bagian integral dari suatu organisasi sosial dan
            kesehatan dengan fungsi menyediakan pelayanan paripurna
            (komprehensif).
          </p>
        </span>
      </section>

      {/* Testimonial Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 sm:px-8 lg:px-16">
        {[1, 2, 3, 4].map((_, index) => (
          <div
            key={index}
            className="flex flex-col gap-8 items-start justify-center p-8 bg-white shadow-[0px_24px_32px_-3px_rgba(3,9,50,0.04)] rounded-4xl"
          >
            <p className="font-poppins text-lg md:text-xl italic font-light">
              Click edit button to change this text. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Ut elit tellus, luctus nec
              ullamcorper mattis, pulvinar dapibus leo.
            </p>
            <div className="flex items-center gap-6">
              <Image
                src={Profile}
                alt="Testimonial"
                width={64}
                height={64}
                className="w-16 h-16 rounded-full"
              />
              <span>
                <h4 className="font-medium text-xl font-poppins">John Doe</h4>
                <p className="font-sora text-gray-500">CEO, Company Name</p>
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* Form Section */}
      <section className="flex flex-col-reverse lg:flex-row justify-start items-center gap-12 w-full mt-28 px-4 sm:px-8 lg:px-16">
        {/* Contact Form */}
        <TestimonialForm />
        {/* Contact Girl Image */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <Image
            src={Contact_girl}
            alt="Profile Image"
            width={1000}
            height={1000}
            className="w-full h-auto max-w-[500px] object-contain"
          />
        </div>
      </section>

      <Footer />
    </Page>
  );
};

export default page;
