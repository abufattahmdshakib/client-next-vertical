import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import Image from "next/image";
import React from "react";
import structuralRecordData from "./data";

function StructuralRecord() {
  return (
    <section className="bg-[#0D0D0D] py-[40px] lg:py-[64px] xl:py-[71px] 2xl:py-[80px] 3xl:py-[100px]">
      {/* Header */}
      <div className="mx-auto mb-[30px] max-w-[335px] lg:mb-[34px] lg:max-w-[587px] xl:mb-[42px] 2xl:mb-[48px] 3xl:mb-[60px]">
        <SectionHeader
          title="The Structural"
          highlight="Record"
          descClass="text-center"
          description="Celebrating the milestones that shaped our architectural journey."
        />
      </div>

      {/* Mobile / Tablet Cards */}
      <div className="mx-auto grid max-w-[335px] grid-cols-1 gap-[16px] lg:hidden">
        {structuralRecordData.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden rounded-[8px] border border-white/10 bg-black"
          >
            <div className="p-[16px]">
              <p className="mb-[12px] text-[12px] leading-[1.5] text-[#FFFFFFB2]">{item.year}</p>

              <h3 className="mb-[8px] font-playfair text-[24px] font-[400] italic leading-[1.14] text-[#FFFFFF]">
                {item.title}
              </h3>

              <p className="line-clamp-3 text-[14px] leading-[1.5] text-[#FFFFFFCC]">
                {item.description}
              </p>
            </div>

            <div className="relative h-[153px] w-full overflow-hidden rounded-b-[8px]">
              <Image src={item.image} alt={item.title} fill className="object-cover" />
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Rows */}
      <div className="mx-auto hidden lg:block lg:max-w-[681px] xl:max-w-[909px] 2xl:max-w-[1022px] 3xl:max-w-[1278px]">
        <div className="w-full">
          {structuralRecordData.map((item, index) => (
            <div
              key={item.id}
              className={`group mx-auto grid w-full grid-cols-[34px_158px_164px_127px] items-center justify-between border-b border-[#FFFFFF] py-[14px] xl:grid-cols-[45px_211px_219px_170px] xl:py-[18px] 2xl:grid-cols-[51px_237px_247px_192px] 2xl:py-[21px] 3xl:grid-cols-[64px_297px_309px_240px] 3xl:py-[26px] ${
                index === 0 ? "border-t" : ""
              }`}
            >
              {/* Year */}
              <div>
                <p className="text-[12px] font-[400] leading-[1.14] text-[#FFFFFFE0] xl:text-[13px] 2xl:text-[14px] 3xl:text-[18px]">
                  {item.year}
                </p>
              </div>

              {/* Title */}
              <div>
                <h3 className="font-playfair text-[14px] font-[400] italic leading-[1.14] text-[#FFFFFF] transition-colors duration-300 group-hover:text-[#FCEB6A] xl:text-[18px] 2xl:text-[21px] 3xl:text-[26px]">
                  {item.title}
                </h3>
              </div>

              {/* Description */}
              <div>
                <p className="max-w-[164px] font-[300] leading-[1.5] text-[#FFFFFFCC] lg:text-[9px] xl:max-w-[219px] xl:text-[10px] 2xl:max-w-[247px] 2xl:text-[11px] 3xl:max-w-[309px] 3xl:text-[14px]">
                  {item.description}
                </p>
              </div>

              {/* Image */}
              <div className="flex justify-end">
                <div className="group relative h-[60px] w-[128px] overflow-hidden xl:h-[80px] xl:w-[170px] 2xl:h-[90px] 2xl:w-[192px] 3xl:h-[113px] 3xl:w-[240px]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-all duration-700 ease-out group-hover:translate-x-[8px] group-hover:scale-[1.1]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StructuralRecord;
