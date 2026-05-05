"use client";
import Image from "next/image";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";

export default function ReadytoMakeAnimationPage() {
  const bgRoundRef = useRef(null);

  useEffect(() => {
    if (bgRoundRef.current) {
      gsap.to(bgRoundRef.current, {
        rotation: 360,
        duration: 8,
        ease: "none",
        repeat: -1,
      });
    }
  }, []);

  return (
    <div className="container relative mx-auto flex items-center justify-center overflow-visible">
      <div className="relative flex items-center justify-end overflow-hidden">
        <Image
          ref={bgRoundRef}
          src="/assets/readytoMake/ready.svg"
          alt="Decorative shape"
          width={50}
          height={50}
          className="h-[16px] w-[16px] object-contain opacity-100 lg:h-[28px] lg:w-[28px] xl:h-[34px] xl:w-[34px] 2xl:h-[38px] 2xl:w-[38px] 3xl:h-[48px] 3xl:w-[48px]"
        />
      </div>
    </div>
  );
}
