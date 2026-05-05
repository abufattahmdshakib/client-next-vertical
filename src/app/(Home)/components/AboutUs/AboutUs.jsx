"use client";

import React from "react";
import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import aboutUsImages from "./data";
import "./aboutUs.css";
import CommonButton from "@/components/ui/CommonAnimatedButton/CommonButton";
import Link from "next/link";

function AboutUs() {
  const visibleImages = aboutUsImages.slice(0, 4);

  const minItems = 12;

  const baseRepeatCount = aboutUsImages.length > 0 ? Math.ceil(minItems / aboutUsImages.length) : 0;

  const baseImages =
    aboutUsImages.length > 0
      ? Array.from({ length: baseRepeatCount }, () => aboutUsImages).flat()
      : [];

  const firstHalf = baseImages.map((item, index) => ({
    ...item,
    uniqueKey: `first-${item.id}-${index}`,
    localIndex: index,
  }));

  const secondHalf = baseImages.map((item, index) => ({
    ...item,
    uniqueKey: `second-${item.id}-${index}`,
    localIndex: index,
  }));

  const marqueeImages = [...firstHalf, ...secondHalf];

  const CARD_WIDTH = 320 + 24;
  const SPEED = 120;

  const duration = baseImages.length > 0 ? (baseImages.length * CARD_WIDTH) / SPEED : 0;

  return (
    <section
      id="about-us"
      className="h-[636px] w-full bg-[url('/assets/aboutUs/AboutUsMobile.png')] bg-cover bg-center bg-no-repeat py-[100px] py-[40px] lg:h-[520px] lg:bg-[url('/assets/aboutUs/aboutDesktopBg.png')] lg:py-[60px] xl:h-[602px] xl:py-[71px] 2xl:h-[677px] 2xl:py-[80px] 3xl:h-[846px] 3xl:py-[100px]"
    >
      <div className="mx-auto grid max-w-[335px] items-start lg:max-w-[950px] lg:grid-cols-2 lg:gap-[2px] xl:max-w-[1138px] xl:gap-[133px] 2xl:max-w-[1280px] 2xl:gap-[150px] 3xl:max-w-[1600px] 3xl:gap-[188px]">
        {/* Left */}
        <div className="flex w-[335px] flex-col items-center text-center lg:w-[380px] lg:items-start lg:text-left xl:w-[470px] 2xl:w-[528px] 3xl:w-[661px]">
          <div className="mb-[14px] inline-flex items-center gap-[6px] rounded-full bg-[#1B1B1B] px-2 py-1 lg:mb-[16px] xl:mb-[17px] xl:gap-[8px] 2xl:mb-[19px] 3xl:mb-[24px] 3xl:gap-[10px]">
            <span className="h-[4px] w-[4px] rounded-full bg-[#FFFFFF] xl:h-[5px] xl:w-[5px] 3xl:h-[6px] 3xl:w-[6px]"></span>
            <span className="text-[10px] font-[400] leading-[1.5] tracking-[-0.02em] text-[#FFFFFF] xl:text-[10px] 2xl:text-[12px] 3xl:text-[14px]">
              About Us
            </span>
          </div>

          <SectionHeader
            centerTitle={true}
            titleClass="!text-[24px] lg:!text-[22px] xl:!text-[28px] 2xl:!text-[32px] 3xl:!text-[40px] text-center lg:text-left"
            highlightFirst={true}
            highlight="Trusted"
            title="by forward-thinking clients across Bangladesh"
          />

          {/* Avatars */}
          <div className="mt-[20px] flex items-center justify-center lg:mt-[18px] lg:justify-start xl:mt-[21px] 2xl:mt-[24px] 3xl:mt-[30px]">
            {visibleImages.map((item, index) => (
              <div
                key={item.id}
                className={`relative h-[36px] w-[36px] overflow-hidden rounded-full border-2 border-black lg:h-[40px] lg:w-[40px] xl:h-[48px] xl:w-[48px] 2xl:h-[54px] 2xl:w-[54px] 3xl:h-[68px] 3xl:w-[68px] ${
                  index !== 0 ? "-ml-3 xl:-ml-4 3xl:-ml-5" : ""
                }`}
              >
                <Image
                  src={item.thumbnail}
                  alt={`About Us ${item.id}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <p className="mt-[12px] text-[14px] font-[300] leading-[1.5] tracking-[-0.02em] text-[#FFFFFF] lg:text-[12px] xl:text-[13px] 2xl:text-[14px] 3xl:text-[18px]">
            10k+ Rating (4.8)
          </p>
        </div>

        {/* Right */}
        <div className="flex w-[335px] flex-col items-center text-center lg:w-[500px] lg:items-start lg:text-left xl:w-[533px] 2xl:w-[600px] 3xl:w-[750px]">
          <SectionHeader
            descClass="text-center lg:text-left"
            description={
              <>
                Vertical Architects was founded{" "}
                <span className="font-medium text-[#FFFFFF]/45">
                  by two friends during their post-graduation and internship days, driven by a
                  shared passion for creating spaces that inspire and endure. What began as an
                  ambitious collaboration between two emerging designers has evolved into a
                  multi-professional
                </span>{" "}
                architectural team united by a common vision.
              </>
            }
          />

          <div className="mt-[30px] flex justify-center lg:mt-[14px] lg:justify-start xl:mt-[17px] 2xl:mt-[19px] 3xl:mt-[24px]">
            <Link href="#our-team">
              <CommonButton text="Our Team" hoverText="Our Team" />
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-[30px] overflow-hidden lg:mt-[36px] xl:mt-[42px] 2xl:mt-[48px] 3xl:mt-[60px]">
        <div className="marquee">
          <div className="marquee-track" style={{ animationDuration: `${duration}s` }}>
            {marqueeImages.map((item) => (
              <div
                key={item.uniqueKey}
                className={`relative h-[106px] w-[160px] flex-shrink-0 overflow-hidden rounded-[10px] lg:h-[180px] lg:w-[280px] xl:h-[196px] xl:w-[294px] 2xl:h-[220px] 2xl:w-[330px] 3xl:h-[275px] 3xl:w-[413px] ${
                  item.localIndex % 2 === 0
                    ? "mt-0"
                    : "mt-[16px] lg:mt-[24px] xl:mt-[28px] 2xl:mt-[32px] 3xl:mt-[40px]"
                }`}
              >
                <Image src={item.image} alt={`Marquee ${item.id}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
