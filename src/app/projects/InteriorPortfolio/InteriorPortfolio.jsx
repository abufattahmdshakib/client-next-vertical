"use client";

import React, { useMemo, useState } from "react";
import CommonButton from "@/components/ui/CommonAnimatedButton/CommonButton";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import featuredProjectsData from "@/app/(Home)/components/FeaturedProjects/data";
import ProjectCard from "@/app/(Home)/components/FeaturedProjects/ProjectCard";

function InteriorPortfolio() {
  const [visibleCount, setVisibleCount] = useState(4);

  const interiorProjects = useMemo(() => {
    return featuredProjectsData.filter((item) => item.category === "Interior Portfolio");
  }, []);

  const visibleProjects = interiorProjects.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  const hasMore = visibleCount < interiorProjects.length;

  return (
    <section className="relative overflow-hidden bg-[url('/assets/featuredProjects/InteriorPortfolioMobileBg.png')] bg-cover bg-no-repeat py-[40px] lg:h-auto lg:bg-[url('/assets/featuredProjects/InteriorPortfoliodeskBg.png')] lg:py-[64px] xl:py-[71px] 2xl:py-[80px] 3xl:py-[100px]">
      {/* Header */}
      <div className="mb-[30px] lg:mb-[34px] xl:mb-[42px] 2xl:mb-[48px] 3xl:mb-[60px]">
        <SectionHeader
          title="Interior"
          highlight="Portfolio"
          descClass="text-center mt-3 lg:mt-4 max-w-[700px] mx-auto"
          description="Thoughts, ideas, and stories exploring contemporary architecture, design processes, and the built environment."
        />
      </div>

      {/* Cards */}
      <div className="mx-auto grid max-w-[335px] grid-cols-1 gap-[16px] md:grid-cols-2 lg:max-w-[681px] lg:gap-[21px] xl:max-w-[909px] xl:gap-[28px] 2xl:max-w-[1022px] 2xl:gap-[32px] 3xl:max-w-[1278px] 3xl:gap-[40px]">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} href={`/projects/${project.slug}`} />
        ))}
      </div>

      {/* Load More Button */}
      {hasMore && (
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

export default InteriorPortfolio;
