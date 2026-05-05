import CommonButton from "@/components/ui/CommonAnimatedButton/CommonButton";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import React from "react";
import Link from "next/link";
import ReadytoMakeAnimationPage from "./ReadytoMakeAnimationPage";

function ReadytoMake() {
  return (
    <section className="relative my-[40px] w-full overflow-hidden bg-[url('/assets/readytoMake/readyToMakeMobileBg.png')] bg-cover bg-center bg-no-repeat py-[40px] lg:my-[60px] lg:bg-[url('/assets/readytoMake/readydeskBg.png')] lg:py-[60px] xl:my-[71px] xl:py-[71px] 2xl:my-[80px] 2xl:py-[80px] 3xl:my-[100px] 3xl:py-[100px]">
      <div className="absolute left-[100px] top-[20px] w-full lg:left-[128px] lg:top-[30px] xl:left-[140px] xl:top-[40px] 2xl:left-[154px] 2xl:top-[50px] 3xl:left-[184px] 3xl:top-[70px]">
        <ReadytoMakeAnimationPage />
      </div>
      <SectionHeader highlight="Ready to Make" />
      <SectionHeader
        title="Your Next Move"
        descClass="text-center"
        description={<>Let's shape meaningful spaces together.</>}
      />
      <div className="mt-[20px] grid justify-center lg:mt-[24px] xl:mt-[28px] 2xl:mt-[32px] 3xl:mt-[40px]">
        <Link href="/contact">
          <CommonButton text="Contact Us" hoverText="Contact Us" />
        </Link>
      </div>
    </section>
  );
}

export default ReadytoMake;
