"use client";

import CommonButton from "@/components/ui/CommonAnimatedButton/CommonButton";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import React from "react";
import { useRouter } from "next/navigation";
import architectureJournalData from "./data";
import ArchitectureBlogCard from "./ArchitectureBlogCard";

function ArchitectureJournal() {
  const router = useRouter();

  return (
    <div className="overflow-hidden bg-[url('/assets/architectureJournal/architectureJournalMobileBg.png')] bg-cover bg-no-repeat py-[40px] lg:bg-[url('/assets/architectureJournal/architectureJournaldeDesktopBg.png')] lg:py-[64px] xl:py-[71px] 2xl:py-[80px] 3xl:py-[100px]">
      <section className="mb-[30px] lg:mb-[34px] xl:mb-[42px] 2xl:mb-[48px] 3xl:mb-[60px]">
        <SectionHeader
          title="The"
          highlight="Architecture Journal"
          descClass="text-center"
          description={
            <>A structured approach that transforms ideas into functional, enduring spaces.</>
          }
        />
      </section>

      <section className="mx-auto mb-[30px] max-w-[335px] lg:mb-[34px] lg:max-w-[950px] xl:mb-[42px] xl:max-w-[1013px] 2xl:mb-[48px] 2xl:max-w-[1140px] 3xl:mb-[60px] 3xl:max-w-[1425px]">
        <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2 lg:grid-cols-3 lg:gap-[22px] xl:gap-[28px] 2xl:gap-[32px] 3xl:gap-[40px]">
          {architectureJournalData.slice(0, 3).map((item) => (
            <ArchitectureBlogCard
              key={item.id}
              item={item}
              onClick={() => router.push(`/blogs/${item.slug}`)}
            />
          ))}
        </div>
      </section>

      <div className="flex justify-center">
        <div onClick={() => router.push("/blogs")}>
          <CommonButton text="More Blogs" hoverText="More Blogs" />
        </div>
      </div>
    </div>
  );
}

export default ArchitectureJournal;
