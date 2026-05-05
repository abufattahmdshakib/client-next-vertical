import CommonButton from "@/components/ui/CommonAnimatedButton/CommonButton";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import Image from "next/image";
import React from "react";
import Link from "next/link";

function MobileHero() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-[url('/assets/hero/HeroMobile.png')] bg-cover bg-center bg-no-repeat lm:h-[700px]">
      {/* Center wrapper */}
      <div className="flex h-full flex-col items-center justify-center px-4 text-center">
        <h2 className="font-playfair text-[32px] font-[400] italic leading-[1.1] text-[#FFFFFFE0]">
          Where Creativity Meets <br />
          Functional Architecture
        </h2>

        <section>
          <SectionHeader
            descClass="text-center"
            description={
              <>
                A Bangladesh-based architecture and interior consultancy committed to transforming
                spaces into meaningful experiences through innovative design and thoughtful
                execution.
              </>
            }
          />
        </section>

        <div className="mt-[40px] flex justify-center">
          <Link href="#our-services">
            <CommonButton
              text="Our Services"
              hoverText="Our Services"
              bgColor="#FCEB6A"
              hoverBgColor="#FFFFFF"
            />
          </Link>
        </div>
      </div>

      {/* Bottom image */}
      <div className="absolute bottom-0 left-1/2 z-10 w-full -translate-x-1/2">
        <Image
          src="/assets/hero/Vertical.png"
          alt="Hero bottom image"
          width={375}
          height={120}
          className="h-auto w-full object-contain"
          priority
        />
      </div>
    </div>
  );
}

export default MobileHero;
