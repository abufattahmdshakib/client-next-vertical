"use client";

import React from "react";
import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import "../../../(Home)/components/AboutUs/aboutUs.css";
import visualShowcaseImages from "./data";

function VisualShowcase() {
  const visibleImages = visualShowcaseImages.slice(0, 4);

  const minItems = 12;

  const baseRepeatCount =
    visualShowcaseImages.length > 0 ? Math.ceil(minItems / visualShowcaseImages.length) : 0;

  const baseImages =
    visualShowcaseImages.length > 0
      ? Array.from({ length: baseRepeatCount }, () => visualShowcaseImages).flat()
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
    <div>
      {/* Header */}
      <div className="">
        <SectionHeader
          title="Visual"
          highlight="Showcase"
          descClass="text-center max-w-[335px] lg:max-w-[325px] xl:max-w-[344px] 2xl:max-w-[488px] 3xl:max-w-[610px] mx-auto"
          description="Discover the refined interiors and thoughtful design elements that define the character of this project."
        />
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
    </div>
  );
}

export default VisualShowcase;
