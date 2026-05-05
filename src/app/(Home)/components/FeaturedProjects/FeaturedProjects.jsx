"use client";

import CommonButton from "@/components/ui/CommonAnimatedButton/CommonButton";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import React from "react";
import { useRouter } from "next/navigation";
import featuredProjectsData from "./data";
import ProjectCard from "./ProjectCard";

function FeaturedProjects() {
  const router = useRouter();

  const displayedProjects = featuredProjectsData.slice(0, 4);

  return (
    <section className="relative overflow-hidden bg-[url('/assets/featuredProjects/featuredProjectsMobilebg.png')] bg-cover bg-no-repeat py-[40px] lg:h-auto lg:bg-[url('/assets/featuredProjects/featuredProjectsDeskBg.png')] lg:py-[64px] xl:py-[71px] 2xl:py-[80px] 3xl:py-[100px]">
      {/* Header */}
      <div className="mb-[30px] lg:mb-[34px] xl:mb-[42px] 2xl:mb-[48px] 3xl:mb-[60px]">
        <SectionHeader
          title="Featured"
          highlight="Projects"
          highlightFirst
          descClass="text-center mx-auto"
          description="A structured approach that transforms ideas into functional, enduring spaces."
        />
      </div>

      {/* Content */}
      <div className="mx-auto grid max-w-[335px] grid-cols-1 gap-[16px] md:grid-cols-2 lg:max-w-[681px] lg:gap-[21px] xl:max-w-[909px] xl:gap-[28px] 2xl:max-w-[1022px] 2xl:gap-[32px] 3xl:max-w-[1278px] 3xl:gap-[40px]">
        {displayedProjects.map((project) => (
          <ProjectCard key={project.id} project={project} href={`/projects/${project.slug}`} />
        ))}
      </div>

      {/* Button */}
      <div className="mt-[30px] flex justify-center lg:mt-[31px] xl:mt-[42px] 2xl:mt-[48px] 3xl:mt-[60px]">
        <div onClick={() => router.push("/projects")}>
          <CommonButton text="More Projects" hoverText="More Projects" />
        </div>
      </div>
    </section>
  );
}

export default FeaturedProjects;
