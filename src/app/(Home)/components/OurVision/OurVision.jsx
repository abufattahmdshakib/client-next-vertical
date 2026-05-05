"use client";

import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import Image from "next/image";
import React from "react";
import AnimationPage from "./AnimationPage";

function OurVision() {
  return (
    <div
      id="our-vision"
      className="h-[753px] w-full bg-[url('/assets/ourVision/OurVisionMobileBg.png')] bg-cover bg-center bg-no-repeat py-[40px] lg:h-[540px] lg:bg-[url('/assets/ourVision/ourVisionDeskBg.png')] lg:py-[60px] xl:h-[574px] xl:py-[70px] 2xl:h-[645px] 2xl:py-[80px] 3xl:h-[807px] 3xl:py-[100px]"
    >
      <div className="mx-auto w-full max-w-[335px] lg:max-w-[950px] xl:max-w-[1138px] 2xl:max-w-[1280px] 3xl:max-w-[1600px]">
        {/* left side */}
        <div>
          <SectionHeader
            titleClass="text-center lg:text-left"
            title="Our"
            highlight="Vision"
            descClass="text-center lg:text-left"
            description={<>Redefining the Skyline, Rooted in Heritage</>}
          />
          <div className="mx-auto grid w-full grid-cols-1 gap-14 lg:max-w-[950px] lg:grid-cols-2 lg:items-start lg:gap-[123px] xl:max-w-[1138px] 2xl:max-w-[1280px] 3xl:max-w-[1600px]">
            {/* left image */}
            <div className="relative mt-[20px] w-full max-w-[790px] lg:mt-[36px] xl:mt-[46px] 2xl:mt-[52px] 3xl:mt-[65px]">
              {/* small image behind main image */}
              <div className="absolute -right-4 -top-8 z-0 lm:-right-5 lm:-top-10 lg:-right-32 lg:-top-16 xl:-right-24 xl:-top-16 2xl:-right-28 2xl:-top-20 3xl:-right-32 3xl:-top-24">
                <AnimationPage />
              </div>

              {/* main image */}
              <div className="relative z-10 mx-auto h-[153px] w-[335px] overflow-hidden rounded-[20px] lg:h-[290px] lg:w-[500px] xl:h-[318px] xl:w-[562px] 2xl:h-[358px] 2xl:w-[632px] 3xl:h-[448px] 3xl:w-[790px]">
                <Image
                  src="/assets/ourVision/leftImage.png"
                  alt="Our vision"
                  width={880}
                  height={560}
                  className="h-full w-full rounded-[20px] object-cover"
                  priority
                />
              </div>
            </div>
            {/* right side */}
            <div className="relative mx-auto mt-[-20px] flex h-[753px] w-[335px] flex-col justify-between lg:mt-[50px] lg:h-[700px] lg:w-[430px] xl:mt-[57px] xl:w-[488px] 2xl:mt-[64px] 2xl:w-[596px] 3xl:mt-[80px] 3xl:w-[687px]">
              <SectionHeader
                descClass="text-center lg:text-left lg:!text-[14px] xl:!text-[15px] 2xl:!text-[18px] 3xl:!text-[22px]"
                description={
                  <>
                    At Vertical Architects,{" "}
                    <span className="text-[#FFFFFF73]">
                      our vision is to redefine the urban landscape of Dhaka and beyond.
                    </span>{" "}
                    We aspire to elevate architectural design to new heights by seamlessly{" "}
                    <span className="text-[#FFFFFF73]">
                      blending modern technologies and sustainable practices with a deep respect for
                      the cultural heritage and unique context of Bangladesh
                    </span>
                    . We don’t just build structures; we create landmarks that honor the past while
                    pioneering the future.
                  </>
                }
              />

              {/* right bottom image (OVERLAP) */}
              <div className="absolute bottom-80 right-0 z-50 flex h-[197px] w-full max-w-[335px] justify-end lg:bottom-[252px] lg:h-[240px] lg:max-w-[380px] xl:bottom-[236px] xl:h-[277px] xl:max-w-[426px] 2xl:bottom-[172px] 2xl:h-[312px] 2xl:max-w-[480px] 3xl:bottom-[50px] 3xl:h-[390px] 3xl:max-w-[600px]">
                <Image
                  src="/assets/ourVision/ourVisionRightImage.png"
                  alt="Floor plan"
                  width={620}
                  height={360}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OurVision;
