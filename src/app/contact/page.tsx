import Page from "@/component/Page";
import Image from "next/image";
import React from "react";
import SupportPeople from "../../../public/support_people.png";
import Footer from "@/component/Footer";
import {
  GlobeIcon,
  HomeIcon,
  MailIcon,
  PhoneIcon,
  PrinterIcon,
} from "lucide-react";
import ContactPageForm from "./ContactPageForm";

const page = () => {
  return (
    <Page>
      {/* Header */}
      <div className="flex flex-col items-start justify-start my-8">
        <h3 className="font-poppins text-[28px] sm:text-[36px] lg:text-[42px] font-semibold text-black">
          Need Support?
        </h3>
        <p className="font-poppins text-sm sm:text-base lg:text-[16px] text-[#707070] font-light mt-2">
          Fill in the form to get in touch
        </p>
      </div>

      {/* Main Section */}
      <section className="flex flex-col lg:flex-row items-start w-full mt-8">
        {/* Left Image */}
        <div className="w-full lg:w-1/2 flex justify-start">
          <Image
            src={SupportPeople}
            alt="Support People"
            width={1000}
            height={1000}
            className="w-full max-w-[500px] object-contain self-start max-h-[650px]"
          />
        </div>

        {/* Right Form */}
        <ContactPageForm />
      </section>

      {/* Contact Info */}
      <section className="mt-20">
        <div className="flex justify-between items-center">
          <ContactItem
            icon={<HomeIcon />}
            text="2177 Oak Tree Rd, STE 208, Edison, NJ 08820-1082"
          />
          <ContactItem
            icon={<MailIcon />}
            text="leenam@myparamountlab.com"
            isLink
            linkType="email"
          />
        </div>

        <div className="flex justify-around mt-8">
          <ContactItem
            icon={<PhoneIcon />}
            text="908-834-8034/35"
            isLink
            linkType="tel"
          />
          <ContactItem icon={<PrinterIcon />} text="908-251-5037" />
          <ContactItem
            icon={<GlobeIcon />}
            text="www.myparamountlab.com"
            isLink
            linkType="url"
          />
        </div>
      </section>

      <Footer />
    </Page>
  );
};

// Reusable contact item component
const ContactItem = ({
  icon,
  text,
  isLink = false,
  linkType,
}: {
  icon: React.ReactNode;
  text: string;
  isLink?: boolean;
  linkType?: "email" | "tel" | "url";
}) => {
  let href = "#";
  if (linkType === "email") href = `mailto:${text}`;
  else if (linkType === "tel") href = `tel:${text}`;
  else if (linkType === "url")
    href = `https://${text.replace(/^https?:\/\//, "")}`;

  const content = (
    <span className="flex items-center justify-start text-base sm:text-lg lg:text-xl font-sora text-[#6D6E71] hover:text-[#2D4764] transition-colors">
      <span className="flex items-center justify-center w-10 h-10 bg-[#2D4764] hover:bg-[#1b324a] rounded-full text-white mr-3 transition-colors">
        {icon}
      </span>
      {text}
    </span>
  );

  return isLink ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block">
      {content}
    </a>
  ) : (
    <div>{content}</div>
  );
};

export default page;
