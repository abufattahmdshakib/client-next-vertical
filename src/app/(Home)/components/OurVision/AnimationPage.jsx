"use client";
import Image from "next/image";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";

export default function AnimationPage() {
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
          src="/assets/ourVision/ourVisionVector.png"
          alt="Decorative shape"
          width={150}
          height={150}
          className="h-[70px] w-[70px] object-contain opacity-100 lg:h-[80px] lg:w-[80px] xl:h-[96px] xl:w-[96px] 2xl:h-[108px] 2xl:w-[108px] 3xl:h-[135px] 3xl:w-[135px]"
        />
      </div>
    </div>
  );
}
