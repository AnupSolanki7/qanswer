import React from "react";
import Phone from "../../public/phone.svg";
import Email from "../../public/email.svg";
import Printer from "../../public/printer.svg";
import Location from "../../public/location.svg";
import Facebook from "../../public/facebook.svg";
import Instagram from "../../public/instagram.svg";
import Twitter from "../../public/twitter.svg";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="max-w-[1920px] relative mx-auto mt-16 md:mt-32">
      <section className="rounded-t-[24px] footer-bg px-8 lg:px-12 py-8">
        {/* Grid Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-white">
          {/* Contact Info */}
          <div>
            <h3 className="font-poppins text-xl font-semibold mb-4">Get In Touch</h3>
            <ul className="text-base font-poppins space-y-3">
              <li className="flex items-center">
                <Image src={Phone} alt="phone" className="mr-2 w-5 h-5" />
                +1 234 567 890
              </li>
              <li className="flex items-center">
                <Image src={Email} alt="email" className="mr-2 w-5 h-5" />
                info@example.com
              </li>
              <li className="flex items-center">
                <Image src={Printer} alt="printer" className="mr-2 w-5 h-5" />
                +1 234 567 890
              </li>
              <li className="flex items-center">
                <Image src={Location} alt="location" className="mr-2 w-5 h-5" />
                123 Main St, Anytown, USA
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-poppins text-xl font-semibold mb-4">Company</h3>
            <ul className="text-base font-poppins space-y-3">
              <li>About</li>
              <li>Career</li>
              <li>Testimonial</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-poppins text-xl font-semibold mb-4">Legal</h3>
            <ul className="text-base font-poppins space-y-3">
              <li>Privacy Policy</li>
              <li>Terms & Services</li>
              <li>HIPAA compliance</li>
            </ul>
          </div>

          {/* Social & Payment */}
          <div>
            <h3 className="font-poppins text-xl font-semibold mb-4">
              Connect With Us
            </h3>
            <div className="flex items-center gap-4 mb-6">
              <Image src={Facebook} alt="facebook" className="w-6 h-6 cursor-pointer" />
              <Image src={Instagram} alt="instagram" className="w-6 h-6 cursor-pointer" />
              <Image src={Twitter} alt="twitter" className="w-6 h-6 cursor-pointer" />
            </div>
            <p className="text-sm font-poppins">We accept these payment</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t mt-8 pt-4 text-center text-sm font-poppins text-white border-white">
          All Rights Reserved © Copyrights
        </div>
      </section>
    </footer>
  );
};

export default Footer;
