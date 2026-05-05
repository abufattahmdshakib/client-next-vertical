"use client";

import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import Image from "next/image";
import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clientsSayData from "./data";
import AnimationPage from "../OurVision/AnimationPage";

function ClientsSay() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeItem = clientsSayData[activeIndex];

  const formattedQuote = useMemo(() => {
    if (!activeItem?.quote) return null;

    if (!activeItem.highlightText) {
      return activeItem.quote;
    }

    const parts = activeItem.quote.split(activeItem.highlightText);

    return (
      <>
        {parts[0]}
        <span className="font-playfair text-[18px] font-[400] italic leading-[1.5] tracking-[-0.02em] text-[#FCEB6A]/60 lg:text-[20px] xl:text-[22px] 2xl:text-[25px] 3xl:text-[32px]">
          {activeItem.highlightText}
        </span>
        {parts[1]}
      </>
    );
  }, [activeItem]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? clientsSayData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === clientsSayData.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="testimonial"
      className="relative h-[714px] overflow-hidden bg-[url('/assets/clientsSay/clientsayMobileBg.png')] bg-cover bg-no-repeat py-[40px] lg:h-auto lg:bg-[url('/assets/clientsSay/clientsaydeskBg.png')] lg:py-[64px] xl:py-[71px] 2xl:py-[80px] 3xl:py-[100px]"
    >
      {/* Header */}
      <div className="mb-[30px] lg:mb-[34px] xl:mb-[42px] 2xl:mb-[48px] 3xl:mb-[60px]">
        <SectionHeader
          title="What Our"
          highlight="Clients Say"
          descClass="mt-3 text-center lg:mt-4"
          description="Honest feedback from clients we’ve partnered with across diverse projects."
        />
      </div>

      {/* Content */}
      <div className="mx-auto grid w-full max-w-[335px] grid-cols-1 items-center gap-[20px] lg:max-w-[900px] lg:grid-cols-[230px_650px] lg:gap-[24px] xl:max-w-[978px] xl:grid-cols-[263px_686px] xl:gap-[28px] 2xl:max-w-[1100px] 2xl:grid-cols-[296px_772px] 2xl:gap-[32px] 3xl:max-w-[1376px] 3xl:grid-cols-[371px_965px] 3xl:gap-[40px]">
        {/* Left Image */}
        <div className="relative flex justify-center lg:justify-start">
          <div className="absolute -right-4 top-[-50px] z-0 overflow-hidden lg:left-[-46px] lg:right-auto lg:top-[-50px] xl:left-[-60px] xl:top-[-50px] 2xl:left-[-62px] 2xl:top-[-62px] 3xl:left-[-82px] 3xl:top-[-68px]">
            <AnimationPage />
          </div>

          <div className="relative z-10 h-[280px] w-[335px] shrink-0 overflow-hidden rounded-[16px] lg:h-[280px] lg:w-[230px] xl:h-[303px] xl:w-[263px] 2xl:h-[340px] 2xl:w-[296px] 3xl:h-[426px] 3xl:w-[371px]">
            <AnimatePresence>
              <motion.div
                key={activeItem.id}
                initial={{ x: -120, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -120, opacity: 0 }}
                transition={{
                  duration: 0.9,
                  ease: [0.3, 0.6, 0.3, 1],
                }}
                className="absolute inset-0"
              >
                <Image src={activeItem.image} alt={activeItem.name} fill className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Card */}
        <div
          className="relative mx-auto mb-[20px] h-[153px] w-full max-w-[335px] shrink-0 overflow-hidden rounded-[16px] px-[10px] py-[10px] lg:h-[280px] lg:max-w-[650px] lg:px-[42px] lg:py-[42px] xl:h-[303px] xl:max-w-[686px] xl:px-[64px] xl:py-[48px] 2xl:h-[340px] 2xl:max-w-[772px] 2xl:px-[72px] 2xl:py-[54px] 3xl:h-[426px] 3xl:max-w-[965px] 3xl:px-[90px] 3xl:py-[68px]"
          style={{
            backgroundImage: "url('/assets/clientsSay/clientsayRightBg.png')",
            backgroundPosition: "right bottom",
            backgroundRepeat: "no-repeat",
            backgroundSize: "contain",
          }}
        >
          <div className="relative z-10 h-full">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeItem.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <div className="max-w-[315px] lg:max-w-[500px] xl:max-w-[558px] 2xl:max-w-[628px] 3xl:max-w-[785px]">
                  <p className="text-[18px] font-[500] leading-[1.5] tracking-[-0.02em] text-[#FFFFFF] lg:text-[20px] xl:text-[22px] 2xl:text-[25px] 3xl:text-[32px]">
                    <span className="mr-1 align-top text-white">“</span>
                    {formattedQuote}
                    <span className="ml-1 align-top text-white">”</span>
                  </p>
                </div>

                <div className="mt-[12px] lg:mt-[56px] xl:mt-[61px] 2xl:mt-[68px] 3xl:mt-[86px]">
                  <h4 className="text-[14px] font-[500] leading-[1.5] tracking-[-0.02em] text-[#FFFFFFE0] lg:text-[12px] xl:text-[14px] 2xl:text-[16px] 3xl:text-[20px]">
                    {activeItem.name}
                  </h4>
                  <p className="mt-1 text-[14px] font-[400] leading-[1.5] tracking-[-0.02em] text-[#FFFFFFE0] lg:text-[10px] xl:text-[10px] 2xl:text-[13px] 3xl:text-[16px]">
                    {activeItem.designation}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Fixed Buttons */}
            <div className="absolute bottom-0 right-0 hidden items-end justify-end gap-[25px] lg:flex lg:gap-[13px] xl:gap-[13px] 2xl:gap-[15px] 3xl:gap-[19px]">
              <button
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="flex h-[32px] w-[32px] items-center justify-center rounded-[5px] bg-white text-black transition-colors duration-300 hover:bg-[#FCEB6A] lg:h-[20px] lg:w-[20px] xl:h-[22px] xl:w-[22px] 2xl:h-[25px] 2xl:w-[25px] 3xl:h-[32px] 3xl:w-[32px]"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11.25 3.75L6 9L11.25 14.25"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                onClick={handleNext}
                aria-label="Next testimonial"
                className="flex h-[32px] w-[32px] items-center justify-center rounded-[5px] bg-[#FCEB6A] text-black transition-colors duration-300 hover:bg-white lg:h-[20px] lg:w-[20px] xl:h-[22px] xl:w-[22px] 2xl:h-[25px] 2xl:w-[25px] 3xl:h-[32px] 3xl:w-[32px]"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6.75 3.75L12 9L6.75 14.25"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="hidden items-center justify-center gap-[6px] lg:mt-[34px] lg:flex xl:mt-[42px] 2xl:mt-[48px] 3xl:mt-[60px]">
        {clientsSayData.map((item, index) => (
          <button
            key={item.id}
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to testimonial ${index + 1}`}
            className={`rounded-full transition-all duration-300 ${
              activeIndex === index
                ? "h-[5px] w-[28px] bg-[#FCEB6A]"
                : "h-[5px] w-[5px] bg-white/50"
            }`}
          />
        ))}
      </div>
      {/* Fixed Buttons */}
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 justify-center gap-[25px] lg:left-auto lg:right-0 lg:hidden lg:translate-x-0 lg:gap-[13px] xl:gap-[13px] 2xl:gap-[15px] 3xl:gap-[19px]">
        <button
          onClick={handlePrev}
          aria-label="Previous testimonial"
          className="flex h-[32px] w-[32px] items-center justify-center rounded-[5px] bg-white text-black transition-colors duration-300 hover:bg-[#FCEB6A] lg:h-[20px] lg:w-[20px] xl:h-[22px] xl:w-[22px] 2xl:h-[25px] 2xl:w-[25px] 3xl:h-[32px] 3xl:w-[32px]"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11.25 3.75L6 9L11.25 14.25"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          onClick={handleNext}
          aria-label="Next testimonial"
          className="flex h-[32px] w-[32px] items-center justify-center rounded-[5px] bg-[#FCEB6A] text-black transition-colors duration-300 hover:bg-white lg:h-[20px] lg:w-[20px] xl:h-[22px] xl:w-[22px] 2xl:h-[25px] 2xl:w-[25px] 3xl:h-[32px] 3xl:w-[32px]"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6.75 3.75L12 9L6.75 14.25"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}

export default ClientsSay;
