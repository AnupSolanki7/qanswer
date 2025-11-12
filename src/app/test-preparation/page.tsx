import Page from "@/component/Page";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import Footer from "@/component/Footer";
import TestHand from "../../../public/test_hand.png";
import clsx from "clsx";
import Button from "@/component/Button";

const INSTRUCTIONS = [
  {
    title: "Blood Test Instructions",
    items: [
      "Stay hydrated to avoid dizziness.",
      "Inform technician if on blood thinners.",
      "For glucose/cholesterol tests, fast 8+ hours (only water).",
      "If not fasting, eat a light meal a few hours before.",
      "Ask your doctor about taking regular meds.",
      "Bring a snack for after your test.",
      "Apply light pressure if bleeding occurs.",
      "Use ice if bruising shows.",
    ],
  },
  {
    title: "Fasting Guidelines",
    items: [
      "Required for most diagnostic tests.",
      "Common fasting tests:",
      "Vitamin A/K, Glucose, Lactose, Lipid, Cholesterol, Carotene, Coenzyme Q10, Calcitonin, Alpha-2 Macroglobulin.",
      "Allowed liquids:",
      "Water, black coffee/tea (no sugar/milk).",
      "Tip: Avoid food from the night before unless instructed otherwise.",
    ],
  },
  {
    title: "24-Hour Urine Sample",
    items: [
      "Bring the sample to the lab within 24 hours before.",
      "Discard first morning urine; collect rest for 24 hours.",
      "Keep sample refrigerated and labeled.",
    ],
  },
  {
    title: "Stool Test Instructions",
    items: [
      "Fill container up to the indicated line.",
      "Label with name, date & time.",
      "Used for: Parasites, Ova, C-Diff, Adenovirus.",
      "Keep sample cool as advised.",
    ],
  },
  {
    title: "Creatinine Clearance Test",
    items: [
      "Involves 24-hour urine + blood sample.",
      "Discard first morning urine on Day 1.",
      "Collect Day 2’s first morning urine.",
      "Inform doctor if pregnant or on medications.",
      "Label container properly.",
    ],
  },
  {
    title: "Copper Plasma & RBC Test",
    items: [
      "Stop vitamins 7 days before test.",
      "Inform doctor about prescriptions.",
      "Avoid multivitamin/mineral supplements.",
      "Stay hydrated unless instructed otherwise.",
      "Do not take zinc or iron supplements before test.",
    ],
  },
  {
    title: "Vitamin & Nutritional Testing",
    items: [
      "Stop Vitamin C, B6, Chromium, Calcium supplements 24 hrs before.",
      "Avoid alcohol the day before test.",
    ],
  },
  {
    title: "Cadmium Test",
    items: [
      "Avoid seafood for 3 days before test.",
      "Symptoms needing testing: cough, dizziness, throat irritation, chills, etc.",
    ],
  },
];

const page = () => {
  return (
    <Page>
      {/* Hero Section */}
      <section className="flex flex-col-reverse lg:flex-row justify-start items-center gap-12 w-full mt-16 px-4 sm:px-6 lg:px-12">
        <div className="w-full lg:w-1/2 flex flex-col items-start justify-start">
          <h1 className="font-poppins text-2xl sm:text-3xl lg:text-[32px] font-semibold text-black">
            Preparing for Your Test
          </h1>
          <ul className="font-poppins mt-8 pl-6 list-disc space-y-4 text-black text-sm sm:text-base">
            <li>
              When you are going for a diagnostic test, it is imperative to know
              what preparations you have to do to ensure accurate results. The
              doctor will discuss with you what preparations need to be done.
              Make sure to follow the instructions provided to you by your
              doctor.
            </li>
            <li>
              A professional technician will be in charge of the test. They will
              also check and verify if you have done the required preparations.
              To make things easier for you and the technician, here are some
              key points to remember before you go through with your scheduled
              diagnostic test.
            </li>
          </ul>
        </div>

        <div className="w-full lg:w-1/2 flex justify-center">
          <Image
            src={TestHand}
            alt="Hand holding medical test sample"
            width={500}
            height={500}
            className="w-full h-auto max-w-[500px] object-contain"
            priority
          />
        </div>
      </section>

      {/* CTA Button */}
      <div className="mt-12 flex w-full justify-center px-4">
        <Button className="w-max"
        >
          <ArrowDown /> Load More
        </Button>
      </div>

      {/* Instruction Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-8 px-4 sm:px-8 lg:px-16 my-16">
        {INSTRUCTIONS.map((content, index) => (
          <div
            key={`instruction-${index}`}
            className={clsx(
              "border border-[#A6A6A6] p-6 w-[90%] bg-white shadow-sm",
              index % 2 === 1 && "ml-auto"
            )}
          >
            <h2 className="font-poppins text-xl font-semibold text-black">
              {content.title}
            </h2>
            <ul className="font-poppins mt-6 pl-5 list-disc space-y-2 text-black text-sm sm:text-base">
              {content.items.map((item, i) => (
                <li key={`item-${index}-${i}`}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <Footer />
    </Page>
  );
};

export default page;
