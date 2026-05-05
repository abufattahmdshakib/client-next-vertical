"use client";

import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import theMindsData from "./data";

function TheMinds() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div
      id="our-team"
      className="relative overflow-hidden bg-[url('/assets/theMinds/theMindsmobileBg.png')] bg-cover bg-no-repeat py-[40px] lg:bg-[url('/assets/theMinds/theMindsDEsktopBg.png')] lg:py-[64px] xl:py-[71px] 2xl:py-[80px] 3xl:py-[100px]"
    >
      {/* HEADER  */}
      <div className="mb-[30px] lg:mb-[34px] xl:mb-[42px] 2xl:mb-[48px] 3xl:mb-[60px]">
        <div className="flex justify-center gap-2">
          <SectionHeader title="The" highlight="Minds" />
          <SectionHeader title="Behind the" highlight="Design" />
        </div>

        <SectionHeader
          descClass="text-center mt-4"
          description="A structured approach that transforms ideas into functional, enduring spaces."
        />
      </div>

      {/*  CONTENT  */}
      <div className="mx-auto grid w-full max-w-[335px] grid-cols-1 justify-center gap-[30px] lg:max-w-[890px] lg:grid-cols-[260px_500px] lg:gap-[64px] xl:max-w-[939px] xl:grid-cols-[298px_540px] xl:gap-[71px] 2xl:max-w-[1056px] 2xl:grid-cols-[336px_608px] 2xl:gap-[80px] 3xl:max-w-[1320px] 3xl:grid-cols-[420px_760px] 3xl:gap-[100px]">
        {/* LEFT IMAGE */}
        <div className="relative mx-auto h-[295px] w-[262px] rounded-[18px] lg:mx-0 lg:h-[340px] lg:w-[260px] xl:h-[367px] xl:w-[298px] 2xl:h-[413px] 2xl:w-[336px] 3xl:h-[517px] 3xl:w-[420px]">
          <AnimatePresence>
            <motion.div
              key={activeIndex}
              initial={{ x: -120, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -120, opacity: 0 }}
              transition={{
                duration: 0.9,
                ease: [0.3, 0.6, 0.3, 1],
              }}
              className="absolute inset-0"
            >
              <Image
                src={theMindsData[activeIndex].image}
                alt={theMindsData[activeIndex].name}
                width={460}
                height={517}
                quality={100}
                priority
                className="h-full w-full rounded-[18px] object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex w-[335px] flex-col lg:w-[500px] lg:py-[12px] xl:w-[540px] xl:py-[15px] 2xl:w-[608px] 2xl:py-[17px] 3xl:w-[760px] 3xl:py-[21px]">
          {theMindsData.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <div
                key={index}
                onMouseEnter={() => setActiveIndex(index)}
                className="group relative cursor-pointer border-t border-[#FFFFFF33] py-[7px] lg:py-[9px] xl:py-[11px] 2xl:py-[13px] 3xl:py-[20px]"
              >
                {/* GRID CONTENT */}
                <div className="grid grid-cols-12 items-center">
                  {/* NUMBER */}
                  <span className="col-span-1 text-[10px] font-[500] tracking-[0.02em] text-[#FFFFFFE0] lg:text-[9px] xl:text-[11px] 2xl:text-[13px] 3xl:text-[16px]">
                    {item.no}
                  </span>

                  {/* NAME */}
                  <h3
                    className={`col-span-4 ml-[18px] font-playfair text-[14px] font-[400] italic leading-[1.3] tracking-[0.02em] transition lg:ml-[28px] lg:text-[18px] xl:ml-[32px] xl:text-[21px] 2xl:ml-[36px] 2xl:text-[24px] 3xl:ml-[46px] 3xl:text-[30px] ${
                      isActive ? "text-[#FCEB6A]" : "text-white"
                    }`}
                  >
                    {item.name}
                  </h3>

                  {/* POSITION */}
                  <p className="col-span-6 ml-[14px] text-[8px] font-[400] leading-[1.5] tracking-[0.02em] text-[#FFFFFFE0] lg:ml-[20px] lg:text-[10px] xl:ml-[28px] xl:text-[12px] 2xl:ml-[32px] 2xl:text-[14px] 3xl:ml-[40px] 3xl:text-[18px]">
                    {item.position}
                  </p>

                  {/* ARROW */}
                  <div className="relative ml-auto h-[34px] w-[36px] shrink-0 overflow-hidden">
                    {/* ARROW */}
                    <div className="relative h-[34px] w-[36px] shrink-0 overflow-hidden">
                      {/* WHITE */}
                      <span
                        className={`ease-[cubic-bezier(0.22,1,0.36,1)] absolute transition-all duration-700 ${
                          isActive ? "translate-x-6 opacity-0" : "translate-x-0 opacity-100"
                        }`}
                      >
                        <svg
                          color="white"
                          className="h-[24px] w-[24px] lg:h-[20px] lg:w-[20px] xl:h-[24px] xl:w-[24px] 2xl:h-[27px] 2xl:w-[27px] 3xl:h-[34px] 3xl:w-[34px]"
                          viewBox="0 0 34 34"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g clipPath="url(#clip0_583_251)">
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M25.0907 8.9012C24.6971 9.10905 24.3733 9.64083 24.3733 10.0794C24.3733 10.6235 24.4252 10.6869 26.9554 13.231L29.382 15.671L15.0954 15.688L0.808824 15.7051L0.625145 15.8422C0.524141 15.9176 0.350156 16.0923 0.238461 16.2303C0.0515274 16.4612 0.0353906 16.5214 0.0353906 16.9896C0.0353906 17.5606 0.139648 17.7746 0.582711 18.1125L0.821906 18.295L15.102 18.312L29.382 18.3291L26.9554 20.7691C24.4252 23.3132 24.3733 23.3766 24.3733 23.9207C24.3733 24.3675 24.7004 24.8959 25.1049 25.1022C25.419 25.2624 25.9385 25.2756 26.2846 25.132C26.6138 24.9955 33.7556 17.8777 33.9401 17.5022C34.0764 17.2247 34.1252 16.4924 34.0022 16.5684C33.9657 16.591 33.9358 16.556 33.9358 16.4907C33.9358 16.3346 26.6756 9.06236 26.3515 8.89376C26.0223 8.72256 25.4222 8.72608 25.0907 8.9012ZM0.0234375 17C0.0234375 17.2374 0.0355234 17.3346 0.0501992 17.2159C0.0649414 17.0971 0.0649414 16.9029 0.0501992 16.7842C0.0355234 16.6655 0.0234375 16.7626 0.0234375 17Z"
                              fill="white"
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_583_251">
                              <rect width="34" height="34" fill="white" />
                            </clipPath>
                          </defs>
                        </svg>
                      </span>

                      {/* YELLOW */}
                      <span
                        className={`ease-[cubic-bezier(0.22,1,0.36,1)] absolute transition-all duration-700 ${
                          isActive ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"
                        }`}
                      >
                        <svg
                          color={isActive ? "#FCEB6A" : "white"}
                          className="h-[24px] w-[24px] lg:h-[20px] lg:w-[20px] xl:h-[24px] xl:w-[24px] 2xl:h-[27px] 2xl:w-[27px] 3xl:h-[34px] 3xl:w-[34px]"
                          viewBox="0 0 34 34"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g clipPath="url(#clip0_583_243)">
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M25.0907 8.9012C24.6971 9.10905 24.3733 9.64083 24.3733 10.0794C24.3733 10.6235 24.4252 10.6869 26.9554 13.231L29.382 15.671L15.0954 15.688L0.808824 15.7051L0.625145 15.8422C0.524141 15.9176 0.350156 16.0923 0.238461 16.2303C0.0515274 16.4612 0.0353906 16.5214 0.0353906 16.9896C0.0353906 17.5606 0.139648 17.7746 0.582711 18.1125L0.821906 18.295L15.102 18.312L29.382 18.3291L26.9554 20.7691C24.4252 23.3132 24.3733 23.3766 24.3733 23.9207C24.3733 24.3675 24.7004 24.8959 25.1049 25.1022C25.419 25.2624 25.9385 25.2756 26.2846 25.132C26.6138 24.9955 33.7556 17.8777 33.9401 17.5022C34.0764 17.2247 34.1252 16.4924 34.0022 16.5684C33.9657 16.591 33.9358 16.556 33.9358 16.4907C33.9358 16.3346 26.6756 9.06236 26.3515 8.89376C26.0223 8.72256 25.4222 8.72608 25.0907 8.9012ZM0.0234375 17C0.0234375 17.2374 0.0355234 17.3346 0.0501992 17.2159C0.0649414 17.0971 0.0649414 16.9029 0.0501992 16.7842C0.0355234 16.6655 0.0234375 16.7626 0.0234375 17Z"
                              fill="#FCEB6A"
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_583_243">
                              <rect width="34" height="34" fill="white" />
                            </clipPath>
                          </defs>
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default TheMinds;
