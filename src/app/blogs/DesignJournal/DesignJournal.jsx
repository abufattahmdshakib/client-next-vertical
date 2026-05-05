"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import architectureJournalData from "@/app/(Home)/components/ArchitectureJournal/data";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import CommonButton from "@/components/ui/CommonAnimatedButton/CommonButton";
import ArchitectureBlogCard from "@/app/(Home)/components/ArchitectureJournal/ArchitectureBlogCard";

function DesignJournal() {
  const router = useRouter();
  const [visibleCount, setVisibleCount] = useState(9);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 3);
  };

  const visibleData = architectureJournalData.slice(0, visibleCount);

  return (
    <div className="overflow-hidden bg-[url('/assets/architectureJournal/BlogPageMobileBg.png')] bg-cover bg-no-repeat py-[40px] lg:bg-[url('/assets/architectureJournal/BlogPageDesktopBg.png')] lg:py-[64px] xl:py-[71px] 2xl:py-[80px] 3xl:py-[100px]">
      <div className="mb-[30px] mt-[40px] lg:mb-[34px] lg:mt-[54px] xl:mb-[42px] xl:mt-[71px] 2xl:mb-[48px] 2xl:mt-[80px] 3xl:mb-[60px] 3xl:mt-[100px]">
        <SectionHeader
          title="Design"
          highlight="Journal"
          descClass="text-center w-[326px] lg:w-[400px] xl:w-[417px] 2xl:w-[469px] 3xl:w-[587px] mx-auto"
          description={
            <>
              Thoughts, ideas, and stories exploring contemporary architecture, design processes,
              and the built environment.
            </>
          }
        />
      </div>
      <div className="mx-auto mb-[30px] max-w-[335px] lg:mb-[34px] lg:max-w-[950px] xl:mb-[42px] xl:max-w-[1013px] 2xl:mb-[48px] 2xl:max-w-[1140px] 3xl:mb-[60px] 3xl:max-w-[1425px]">
        <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2 lg:grid-cols-3 lg:gap-[22px] xl:gap-[28px] 2xl:gap-[32px] 3xl:gap-[40px]">
          {visibleData.map((item) => (
            <ArchitectureBlogCard
              key={item.id}
              item={item}
              onClick={() => router.push(`/blogs/${item.slug}`)}
            />
          ))}
        </div>
      </div>

      {visibleCount < architectureJournalData.length && (
        <div className="mt-10 flex justify-center" onClick={handleLoadMore}>
          <CommonButton text="More Blogs" hoverText="More Blogs" />
        </div>
      )}
    </div>
  );
}

export default DesignJournal;
