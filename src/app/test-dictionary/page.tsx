"use client";

import Button from "@/component/Button";
import Page from "@/component/Page";
import Search from "@/component/Search";
import { MdOutlinePictureAsPdf } from "react-icons/md";
import React, { useState } from "react";
import { ArrowDown } from "lucide-react";
import Footer from "@/component/Footer";
import Pagination from "@/component/Pagination";

const Dictionary = () => {
  const [selected, setSelected] = useState<number[]>([]);

  const handleCheckboxToggle = (index: number) => {
    setSelected((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <Page>
      {/* Header */}
      <div className="flex flex-col items-start justify-start my-8 px-4 sm:px-6 lg:px-0">
        <h3 className="font-poppins text-[28px] sm:text-[36px] lg:text-[42px] font-semibold text-black">
          Test Dictionary
        </h3>
      </div>

      <section className="px-4 sm:px-6 lg:px-0">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center my-8 gap-4">
          <p className="text-[#646464] font-sora text-sm">
            Showing 1 to 10 of 240 entries
          </p>
          <Search className="w-full md:w-[220px]" />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
          {[...Array(10)].map((_, index) => {
            const id = `checkbox-${index}`;
            return (
              <label
                key={index}
                htmlFor={id}
                className={`border border-[#CCCBCB] rounded-sm p-6 flex flex-col justify-center items-center gap-3 cursor-pointer transition-all ${
                  selected.includes(index)
                    ? "bg-gradient-to-r from-[#154565] to-[#793146] text-white"
                    : "bg-white"
                }`}
              >
                <input
                  id={id}
                  type="checkbox"
                  checked={selected.includes(index)}
                  onChange={() => handleCheckboxToggle(index)}
                  className="hidden"
                />
                <div className="w-5 h-5 border border-gray-400 rounded-sm bg-white flex items-center justify-center">
                  {selected.includes(index) && (
                    <div className="w-3 h-3 bg-[#154565] rounded-sm" />
                  )}
                </div>

                <p className="font-poppins font-semibold text-[14px]">AR636</p>
                <h3 className="font-poppins font-semibold text-[16px] text-center">
                  11-DEOXYCORTISOL
                </h3>
                <Button className="w-max">
                  <MdOutlinePictureAsPdf /> View PDF
                </Button>
              </label>
            );
          })}
        </div>

        {/* Footer Section */}
        <div className="mt-12 flex flex-col sm:flex-row w-full justify-between items-start sm:items-center gap-4">
          <Button className="w-max">
            <ArrowDown /> Download PDF
          </Button>
          <Pagination
            currentPage={1}
            totalPages={10}
            onPageChange={(p) => console.log(p)}
          />
        </div>
      </section>

      <Footer />
    </Page>
  );
};

export default Dictionary
