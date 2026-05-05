"use client";

import React, { useState, useMemo } from "react";
import CommonButton from "@/components/ui/CommonAnimatedButton/CommonButton";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import featuredProjectsData from "@/app/(Home)/components/FeaturedProjects/data";
import ProjectCard from "@/app/(Home)/components/FeaturedProjects/ProjectCard";

function ArchitecturalPortfolio() {
  const [visibleCount, setVisibleCount] = useState(4);

  const architecturalData = useMemo(() => {
    return featuredProjectsData.filter((item) => item.category === "Architectural Portfolio");
  }, []);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  const visibleData = architecturalData.slice(0, visibleCount);

  return (
    <section className="relative overflow-hidden bg-[url('/assets/featuredProjects/ArchitecturalPortfolioMobileBg.png')] bg-cover bg-no-repeat py-[40px] lg:h-auto lg:bg-[url('/assets/featuredProjects/ArchitecturalPortfolioDEskBg.png')] lg:py-[64px] xl:py-[71px] 2xl:py-[80px] 3xl:py-[100px]">
      {/* Header */}
      <div className="mb-[30px] lg:mb-[34px] xl:mb-[42px] 2xl:mb-[48px] 3xl:mb-[60px]">
        <SectionHeader
          title="Architectural"
          highlight="Portfolio"
          descClass="text-center mt-3 lg:mt-4 max-w-[700px] mx-auto"
          description="Thoughts, ideas, and stories exploring contemporary architecture, design processes, and the built environment."
        />
      </div>

      {/* Cards */}
      <div className="mx-auto grid max-w-[335px] grid-cols-1 gap-[16px] md:grid-cols-2 lg:max-w-[681px] lg:gap-[21px] xl:max-w-[909px] xl:gap-[28px] 2xl:max-w-[1022px] 2xl:gap-[32px] 3xl:max-w-[1278px] 3xl:gap-[40px]">
        {visibleData.map((item) => (
          <ProjectCard
            key={item.id}
            project={item}
            href={`/projects/${item.slug}`}
            titleClass="text-[26px] lg:text-[32px]"
            descClass="text-[15px] lg:text-[16px]"
          />
        ))}
      </div>

      {/* Load More */}
      {visibleCount < architecturalData.length && (
        <div
          className="mt-[30px] flex justify-center lg:mt-[31px] xl:mt-[42px] 2xl:mt-[48px] 3xl:mt-[60px]"
          onClick={handleLoadMore}
        >
          <CommonButton text="More Projects" hoverText="More Projects" />
        </div>
      )}
    </section>
  );
}

export default ArchitecturalPortfolio;
