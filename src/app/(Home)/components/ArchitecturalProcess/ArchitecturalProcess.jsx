"use client";

import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import Image from "next/image";
import React from "react";
import architecturalProcessData from "./data";

function ArchitecturalProcess() {
  return (
    <section
      id="architecture-process"
      className="relative overflow-hidden bg-[url('/assets/architecturalprocess/ArchitecturalProcessMobileBg.png')] bg-cover bg-no-repeat py-[40px] lg:bg-[url('/assets/architecturalprocess/ArchitecturalProcessdeskBg.png')] lg:py-[64px] xl:py-[71px] 2xl:py-[80px] 3xl:py-[100px]"
    >
      {/* Header */}
      <div className="mx-auto mb-[30px] w-[335px] lg:mb-[34px] lg:w-[400px] xl:mb-[42px] xl:w-[440px] 2xl:mb-[48px] 2xl:w-[494px] 3xl:mb-[60px] 3xl:w-[618px]">
        <SectionHeader
          title="Process"
          highlight="Architectural"
          highlightFirst
          descClass="text-center mt-3 lg:mt-4 max-w-[700px] mx-auto"
          description="A structured approach that transforms ideas into functional, enduring spaces."
        />
      </div>

      {/* Content */}
      <div className="mx-auto mt-[30px] grid max-w-[335px] grid-cols-2 gap-[19px] lg:mt-[34px] lg:max-w-[950px] lg:grid-cols-4 lg:gap-[36px] xl:mt-[42px] xl:max-w-[1138px] xl:gap-[44px] 2xl:mt-[48px] 2xl:max-w-[1280px] 2xl:gap-[50px] 3xl:mt-[60px] 3xl:max-w-[1600px] 3xl:gap-[63px]">
        {architecturalProcessData.map((item) => (
          <div
            key={item.id}
            className="group relative overflow-hidden rounded-[22px] border border-[#FFFFFF33] bg-[#181818] p-[14px] lg:p-[12px] xl:p-[15px] 2xl:p-[17px] 3xl:p-[22px]"
          >
            {/* Top Image */}
            <div className="relative mx-auto mb-[10px] h-[91px] w-[130px] overflow-hidden rounded-[16px] lg:mb-[13px] lg:h-[140px] lg:w-[180px] xl:mb-[15px] xl:h-[153px] xl:w-[218px] 2xl:mb-[17px] 2xl:h-[172px] 2xl:w-[245px] 3xl:mb-[22px] 3xl:h-[216px] 3xl:w-[307px]">
              <Image src={item.image} alt={item.title} fill className="object-cover" />
            </div>

            {/* Text */}
            <div className="relative z-10 w-[110px] lg:w-[180px] xl:w-[194px] 2xl:w-[219px] 3xl:w-[274px]">
              <h3 className="mb-[6px] flex items-center gap-[6px] lg:mb-[8px] xl:mb-[9px] 2xl:mb-[11px] 3xl:mb-[14px]">
                <span className="text-[14px] font-[500] leading-[1] tracking-[-0.02em] text-[#FCEB6A] lg:text-[16px] xl:text-[17px] 2xl:text-[19px] 3xl:text-[24px]">
                  {item.no}
                </span>
                <span className="font-playfair text-[14px] font-[400] italic leading-[1.2] tracking-[-0.02em] text-[#FFFFFF] lg:text-[16px] xl:text-[17px] 2xl:text-[19px] 3xl:text-[24px]">
                  {item.title}
                </span>
              </h3>

              <p className="text-[10px] font-[400] leading-[1.5] tracking-[-0.02em] text-[FFFFFFE0] lg:text-[12px] xl:text-[12px] 2xl:text-[14px] 3xl:text-[18px]">
                {item.description}
              </p>
            </div>

            {/* Big Number */}
            <span className="pointer-events-none absolute bottom-1 right-1 text-[34px] font-[700] leading-[1] tracking-[-0.02em] text-[#FFFFFF]/10 lg:bottom-[6px] lg:right-[6px] lg:text-[34px] xl:bottom-[7px] xl:right-[7px] xl:text-[42px] 2xl:bottom-[8px] 2xl:right-[8px] 2xl:text-[48px] 3xl:bottom-[10px] 3xl:right-[10px] 3xl:text-[60px]">
              {item.no}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ArchitecturalProcess;
