"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";

function ProjectCard({
  project,
  href,
  cardClass = "",
  imageWrapperClass = "",
  projectImageClass = "",
  hoverImageClass = "",
  contentClass = "",
  titleClass = "",
  descClass = "",
  showHoverImage = true,
  hoverScaleClass = "group-hover:scale-[1.03]",
}) {
  return (
    <Link
      href={href}
      className={`group block cursor-pointer overflow-hidden rounded-[16px] border border-[#FFFFFF33] bg-[#010101] ${cardClass}`}
    >
      {/* Image */}
      <div
        className={`relative h-[153px] w-full overflow-hidden rounded-t-[16px] lg:h-[184px] xl:h-[202px] 2xl:h-[227px] 3xl:h-[284px] ${imageWrapperClass}`}
      >
        <Image
          src={project.cardImage}
          alt={project.title}
          fill
          className={`object-cover transition-all duration-700 ${
            showHoverImage ? "group-hover:opacity-0" : hoverScaleClass
          } ${projectImageClass}`}
        />

        {showHoverImage && (
          <Image
            src={project.hoverImage || project.cardImage}
            alt={project.title}
            fill
            className={`object-cover opacity-0 transition-all duration-700 ${hoverScaleClass} group-hover:opacity-100 ${hoverImageClass}`}
          />
        )}
      </div>

      {/* Text */}
      <div
        className={`py-[12px] pl-[12px] pr-[12px] lg:py-[10px] lg:pl-[18px] lg:pr-[15px] xl:py-[14px] xl:pl-[25px] xl:pr-[19px] 2xl:py-[16px] 2xl:pl-[28px] 2xl:pr-[22px] 3xl:py-[20px] 3xl:pl-[35px] 3xl:pr-[28px] ${contentClass}`}
      >
        <h3
          className={`mb-[8px] font-playfair text-[14px] font-[400] italic leading-[1.2] tracking-[0.01em] text-[#FFFFFF] lg:mb-[10px] lg:text-[14px] xl:mb-[14px] xl:text-[18px] 2xl:mb-[18px] 2xl:text-[21px] 3xl:mb-[20px] 3xl:text-[26px] ${titleClass}`}
        >
          {project.title}
        </h3>

        <p
          className={`line-clamp-3 text-[12px] leading-[1.5] text-[#FFFFFFB2] lg:text-[10px] xl:text-[12px] 2xl:text-[13px] 3xl:text-[16px] ${descClass}`}
        >
          {project.description}
        </p>
      </div>
    </Link>
  );
}

export default ProjectCard;
