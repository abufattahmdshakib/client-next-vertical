"use client";

import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import servicesData from "./data/index";

const EASE = [0.22, 1, 0.36, 1];

const ServiceIcon = ({ isActive }) => {
  return (
    <motion.svg
      cla
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{ rotate: isActive ? -90 : 0 }}
      transition={{ duration: 0.9, ease: EASE }}
      className="h-[20px] w-[20px] shrink-0 xl:h-[22px] xl:w-[22px] 2xl:h-[25px] 2xl:w-[25px] 3xl:h-[32px] 3xl:w-[32px]"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M15.9499 3.01059C15.883 3.22878 15.1739 5.65728 14.3743 8.40728C13.5745 11.1573 12.889 13.4403 12.8509 13.4807C12.8128 13.521 10.4051 14.2455 7.50039 15.0907C4.5957 15.9358 2.16289 16.6522 2.09414 16.6825C1.99351 16.727 1.98739 16.7448 2.06289 16.7735C2.11445 16.793 4.5332 17.4993 7.43789 18.343C10.3426 19.1866 12.7577 19.8985 12.8048 19.925C12.8534 19.9524 13.5709 22.3034 14.4631 25.3589C15.3279 28.321 16.0529 30.762 16.0743 30.7832C16.1243 30.8332 16.0125 31.2036 17.7526 25.2198C18.5823 22.3667 19.2939 20.0017 19.3339 19.9642C19.3739 19.9267 21.7973 19.2012 24.7191 18.3519C30.7009 16.6132 30.2162 16.7585 30.1738 16.7162C30.1563 16.6986 27.7009 15.9719 24.7176 15.1013L19.2933 13.5184L17.7101 8.09378C16.8393 5.11028 16.1144 2.65678 16.0993 2.64159C16.0841 2.6264 16.0169 2.79246 15.9499 3.01059Z"
        fill={isActive ? "#FCEB6A" : "white"}
        style={{ transition: "fill 0.55s ease-in-out" }}
      />
    </motion.svg>
  );
};

const ServiceArrow = ({ isActive }) => {
  return (
    <div className="relative flex h-5 w-10 items-center justify-center overflow-hidden">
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
  );
};

const ServiceListItem = ({ item, isActive, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative flex w-full items-center justify-between gap-4 py-[20px] text-left transition-colors duration-500 lg:py-[20px] xl:py-[21px] 2xl:py-[24px] 3xl:py-[30px] ${
        isActive ? "text-[#FCEB6A]" : "text-white"
      }`}
    >
      <div className="flex min-w-0 items-center gap-4 lg:gap-[12px] xl:gap-[14px] 2xl:gap-[16px] 3xl:gap-[20px]">
        <ServiceIcon isActive={isActive} />
        <h3 className="font-playfair font-[400] italic leading-[1] tracking-[-0.02em] lg:text-[20px] xl:text-[22px] 2xl:text-[25px] 3xl:text-[32px]">
          {item.title}
        </h3>
      </div>

      <ServiceArrow isActive={isActive} />

      {isActive && (
        <motion.span
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          exit={{ opacity: 0, scaleX: 0 }}
          style={{ originX: 0 }}
          className="absolute bottom-3 left-[34px] right-0 h-[2px] bg-[#FCEB6A] lg:bottom-3 lg:left-[32px] xl:bottom-3 xl:left-[35px] 2xl:left-[38px] 3xl:bottom-4 3xl:left-[46px]"
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      )}
    </button>
  );
};

function OurServices() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = servicesData[activeIndex];

  return (
    <div
      id="our-services"
      className="w-full bg-[url('/assets/ourServices/ourServicesMobilebg.png')] bg-cover bg-center bg-no-repeat py-[40px] text-white lg:bg-[url('/assets/ourServices/ourServicesDesktop.png')] lg:py-[60px] xl:py-[72px] 2xl:py-[80px] 3xl:py-[100px]"
    >
      <section className="mx-auto max-w-[335px] lg:max-w-[950px] xl:max-w-[1138px] 2xl:max-w-[1280px] 3xl:max-w-[1600px]">
        <SectionHeader
          title="Our"
          highlight="Services"
          description={
            <>
              We offer comprehensive architectural and design solutions tailored to transform your
              vision into built reality. From concept to completion, our integrated approach ensures
              excellence at every stage.
            </>
          }
          descClass="mx-auto max-w-[335px] lg:max-w-[600px] xl:max-w-[650px] 2xl:max-w-[700px] 3xl:max-w-[900px] text-center"
        />

        {/* Mobile + Tablet Layout */}
        <div className="mt-[20px] grid grid-cols-1 gap-[20px] lg:hidden">
          {/* Image */}
          <div className="flex w-full justify-center">
            <div className="relative h-[202px] w-full overflow-hidden rounded-[10px]">
              <AnimatePresence mode="sync">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0.78, scale: 1.04, filter: "blur(2px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0.78, scale: 0.985, filter: "blur(2px)" }}
                  transition={{ duration: 1.2, ease: EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeItem.image}
                    alt={activeItem.title}
                    fill
                    quality={100}
                    className="rounded-[10px] object-cover"
                    priority={activeIndex === 0}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* List */}
          <div className="w-full">
            {servicesData.map((item, idx) => (
              <ServiceListItem
                key={item.id}
                item={item}
                isActive={activeIndex === idx}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>

          {/* Content */}
          <div className="relative mx-auto mt-[10px] min-h-[160px] w-full overflow-hidden text-center">
            <AnimatePresence mode="sync">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0.4, filter: "blur(6px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0.2, filter: "blur(4px)" }}
                transition={{
                  opacity: { duration: 0.4 },
                  filter: { duration: 0.4 },
                  default: { duration: 0.9, ease: EASE },
                }}
                className="absolute inset-x-0 top-0"
              >
                <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-[#FCEB6A]" />
                <h3 className="mb-[14px] font-playfair text-[18px] font-[400] italic leading-[1] tracking-[-0.02em]">
                  {activeItem.title}
                </h3>
                <p className="text-[14px] font-[400] leading-[1.5] tracking-[-0.02em] text-[#FFFFFFE0]">
                  {activeItem.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="mx-auto mt-20 hidden w-full max-w-[335px] items-start lg:grid lg:max-w-[950px] lg:grid-cols-[279px_300px_257px] lg:gap-x-[46px] xl:max-w-[1138px] xl:grid-cols-[299px_319px_334px] xl:gap-x-[52px] 2xl:max-w-[1280px] 2xl:grid-cols-[336px_449px_376px] 2xl:gap-x-[59px] 3xl:max-w-[1600px] 3xl:grid-cols-[420px_562px_490px] 3xl:gap-x-[74px]">
          {/* Left Section */}
          <div className="-mt-8 self-start lg:w-[280px] xl:w-[299px] 2xl:w-[336px] 3xl:w-[420px]">
            <div className="flex flex-col justify-start">
              {servicesData.map((item, idx) => (
                <ServiceListItem
                  key={item.id}
                  item={item}
                  isActive={activeIndex === idx}
                  onClick={() => setActiveIndex(idx)}
                />
              ))}
            </div>
          </div>

          {/* Center Section */}
          <div className="mx-auto self-start lg:w-[300px] xl:w-[319px] 2xl:w-[449px] 3xl:w-[562px]">
            <div className="relative mx-auto overflow-hidden rounded-[10px] lg:h-[270px] lg:w-[300px] xl:h-[281px] xl:w-[319px] 2xl:h-[317px] 2xl:w-[449px] 3xl:h-[396px] 3xl:w-[562px]">
              <AnimatePresence mode="sync">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0.78, scale: 1.04, filter: "blur(2px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0.78, scale: 0.985, filter: "blur(2px)" }}
                  transition={{ duration: 1.2, ease: EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeItem.image}
                    alt={activeItem.title}
                    width={600}
                    height={400}
                    quality={100}
                    className="mx-auto rounded-[10px] object-cover lg:h-[270px] lg:w-[300px] xl:h-[281px] xl:w-[319px] 2xl:h-[317px] 2xl:w-[449px] 3xl:h-[396px] 3xl:w-[562px]"
                    priority={activeIndex === 0}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Section */}
          <div className="relative mx-auto self-start overflow-hidden lg:w-[257px] xl:w-[334px] 2xl:w-[376px] 3xl:w-[490px]">
            <AnimatePresence mode="sync">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0.4, filter: "blur(6px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0.2, filter: "blur(4px)" }}
                transition={{
                  opacity: { duration: 0.4 },
                  filter: { duration: 0.4 },
                  default: { duration: 0.9, ease: EASE },
                }}
                className="absolute inset-x-0 top-0"
              >
                <div className="h-1 rounded-full bg-[#FCEB6A] lg:mb-[16px] lg:w-6 xl:mb-[19px] xl:w-8 2xl:mb-[22px] 2xl:w-10 3xl:mb-[28px] 3xl:w-12" />

                <h3 className="font-playfair font-[400] italic leading-[1] tracking-[-0.02em] lg:mb-[16px] lg:text-[20px] xl:mb-[18px] xl:text-[22px] 2xl:mb-[20px] 2xl:text-[25px] 3xl:mb-[25px] 3xl:text-[32px]">
                  {activeItem.title}
                </h3>

                <p className="font-[400] leading-[1.5] tracking-[-0.02em] text-[#FFFFFFE0] lg:text-[12px] xl:text-[13px] 2xl:text-[14px] 3xl:text-[18px]">
                  {activeItem.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* right section er absolute content er height dhorar jonno dummy space */}
            <div className="invisible">
              <div className="mb-8 h-1 w-12" />
              <h3 className="mb-6 font-playfair text-3xl lg:text-4xl">{activeItem.title}</h3>
              <p className="text-lg">{activeItem.description}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default OurServices;
