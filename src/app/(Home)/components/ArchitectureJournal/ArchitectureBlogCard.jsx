"use client";

import Image from "next/image";
import React from "react";

function ArchitectureBlogCard({
  item,
  onClick,
  cardClass = "",
  imageWrapperClass = "",
  cardImageClass = "",
  contentClass = "",
  titleClass = "",
  dateClass = "",
}) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer overflow-hidden rounded-[10px] border border-[#FFFFFF33] bg-[#1A1A1A] p-[7px] lg:p-[6px] xl:p-[7px] 2xl:p-[8px] 3xl:p-[10px] ${cardClass}`}
    >
      <div
        className={`relative h-[212px] w-full lg:h-[184px] xl:h-[202px] 2xl:h-[227px] 3xl:h-[284px] ${imageWrapperClass}`}
      >
        <Image
          src={item.cardImage}
          alt={item.title}
          fill
          className={`rounded-[8px] object-cover ${cardImageClass}`}
        />
      </div>

      <div
        className={`px-[14px] py-[12px] lg:px-[12px] lg:py-[8px] xl:px-[14px] xl:py-[10px] 2xl:px-[16px] 2xl:py-[12px] 3xl:px-[20px] 3xl:py-[15px] ${contentClass}`}
      >
        <h3
          className={`mb-2 font-playfair text-[14px] font-[400] italic leading-[1] tracking-[0.01em] text-[#FFFFFF] lg:text-[12px] xl:text-[13px] 2xl:text-[14px] 3xl:text-[18px] ${titleClass}`}
        >
          {item.title}
        </h3>

        <p
          className={`text-[12px] leading-[25px] text-[#FFFFFFB2] lg:text-[10px] xl:text-[12px] 2xl:text-[13px] 3xl:text-[16px] ${dateClass}`}
        >
          {item.date}
        </p>
      </div>
    </div>
  );
}

export default ArchitectureBlogCard;
