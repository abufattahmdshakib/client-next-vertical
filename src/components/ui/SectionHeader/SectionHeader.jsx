"use client";

export default function SectionHeader({
  title = "",
  highlight = "",
  description = null,
  centerTitle = true,
  titleClass = "",
  descClass = "",
  highlightFirst = false,
}) {
  return (
    <div>
      {/* Title */}
      <h2
        className={`font-playfair text-[24px] font-[400] italic leading-[1.1] text-[#FFFFFF] lm:text-[26px] lg:text-[28px] xl:text-[33px] 2xl:text-[37px] 3xl:text-[46px] ${titleClass ? "" : centerTitle ? "text-center" : "text-left"} ${titleClass} `}
      >
        {highlightFirst ? (
          <>
            <span className="text-[#FCEB6A]">{highlight}</span> {title}
          </>
        ) : (
          <>
            {title} <span className="text-[#FCEB6A]">{highlight}</span>
          </>
        )}
      </h2>

      {/* Description */}
      {description && (
        <div
          className={`mt-4 text-left text-[14px] font-[400] leading-[1.5] tracking-[-0.02em] text-[#FFFFFFE0] lg:mt-2 lg:text-[12px] xl:mt-3 xl:text-[13px] 2xl:mt-4 2xl:text-[14px] 3xl:mt-5 3xl:text-[18px] ${descClass} `}
        >
          {description}
        </div>
      )}
    </div>
  );
}
