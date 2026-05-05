import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import Image from "next/image";
import React from "react";

const momentsData = [
  {
    id: 1,
    year: "2024",
    institute: "Royal Institute of British Architects",
    title: "RIBA International Prize",
    description:
      "Awarded for the most significant and inspirational building of the year, recognizing a dialogue between form and civic purpose.",
    image: "/assets/featuredProjects/featuredProjects2.png",
  },
  {
    id: 2,
    year: "2024",
    institute: "American Institute of Architects",
    title: "AIA Honor Award",
    description:
      "Recognizing design excellence that transforms the relationship between dwelling and landscape through material honesty.",
    image: "/assets/featuredProjects/featuredProjects4.png",
  },
];

function DefiningMoments() {
  return (
    <section className="bg-[#010101] py-[40px] lg:py-[64px] xl:py-[71px] 2xl:py-[80px] 3xl:py-[100px]">
      {/* Header */}
      <div className="mx-auto mb-[30px] max-w-[335px] lg:mb-[34px] lg:max-w-[587px] xl:mb-[42px] 2xl:mb-[48px] 3xl:mb-[60px]">
        <SectionHeader
          title="Defining"
          highlight="Moments"
          descClass="text-center"
          description="Celebrating the milestones that shaped our architectural journey."
        />
      </div>

      {/* Cards */}
      <div className="mx-auto grid max-w-[335px] grid-cols-1 gap-[16px] md:grid-cols-2 lg:max-w-[681px] lg:gap-[21px] xl:max-w-[909px] xl:gap-[28px] 2xl:max-w-[1022px] 2xl:gap-[32px] 3xl:max-w-[1278px] 3xl:gap-[40px]">
        {momentsData.map((item) => (
          <div
            key={item.id}
            className="group overflow-hidden rounded-[16px] border border-[#FFFFFF33] bg-[#010101]"
          >
            {/* Image */}
            <div className="relative h-[153px] w-full overflow-hidden rounded-t-[16px] lg:h-[184px] xl:h-[202px] 2xl:h-[227px] 3xl:h-[284px]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-[1.03]"
              />
            </div>

            {/* Content */}
            <div className="py-[12px] pl-[12px] pr-[12px] lg:py-[10px] lg:pl-[18px] lg:pr-[15px] xl:py-[14px] xl:pl-[25px] xl:pr-[19px] 2xl:py-[16px] 2xl:pl-[28px] 2xl:pr-[22px] 3xl:py-[20px] 3xl:pl-[35px] 3xl:pr-[28px]">
              <div className="mb-[10px] flex items-center justify-between gap-[12px] lg:mb-[10px] xl:mb-[14px] 2xl:mb-[18px] 3xl:mb-[20px]">
                <span className="text-[12px] font-[400] leading-[1.5] text-[#FFFFFFB2] lg:text-[10px] xl:text-[12px] 2xl:text-[13px] 3xl:text-[16px]">
                  {item.year}
                </span>

                <span className="text-right text-[12px] font-[400] leading-[1.5] text-[#FFFFFFB2] lg:text-[10px] xl:text-[12px] 2xl:text-[13px] 3xl:text-[16px]">
                  {item.institute}
                </span>
              </div>

              <h3 className="mb-[8px] font-playfair text-[14px] font-[400] italic leading-[1.1] text-[#FFFFFF] lg:mb-[10px] lg:text-[14px] xl:mb-[14px] xl:text-[18px] 2xl:mb-[18px] 2xl:text-[21px] 3xl:mb-[20px] 3xl:text-[26px]">
                {item.title}
              </h3>

              <p className="text-[12px] leading-[1.5] text-[#FFFFFFB2] lg:text-[10px] xl:text-[12px] 2xl:text-[13px] 3xl:text-[16px]">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default DefiningMoments;
