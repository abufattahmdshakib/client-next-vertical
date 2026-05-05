"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { ArrowDown } from "lucide-react";
import featuredProjectsData from "@/app/(Home)/components/FeaturedProjects/data";
import VisualShowcase from "./VisualShowcase/VisualShowcase";

function Page() {
  const { slug } = useParams();

  const project = featuredProjectsData.find((item) => item.slug === slug);

  if (!project) {
    return <div className="py-20 text-center text-white">Project not found</div>;
  }

  return (
    <div>
      <div>
        {/* HERO SECTION */}
        <section className="relative h-[573px] w-full overflow-hidden lg:h-[500px] xl:h-[569px] 2xl:h-[640px] 3xl:h-[800px]">
          {/* Hero Image */}
          <div className="absolute inset-0">
            <Image
              src={project.desktopCoverImage}
              alt={project.title}
              fill
              priority
              className="hidden object-cover lg:block"
            />
            <Image
              src={project.mobileCoverImage || project.desktopCoverImage}
              alt={project.title}
              fill
              priority
              className="block object-cover lg:hidden"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(0,0,0,0.9)_0%,_rgba(0,0,0,0.5)_60%,_rgba(0,0,0,0.5)_88%,_rgba(0,0,0,0.3)_100%)]" />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 mt-[198px] flex items-center justify-center text-center lg:mt-[200px] xl:mt-[237px] 2xl:mt-[267px] 3xl:mt-[334px]">
            <div className="mx-auto max-w-[335px] lg:max-w-[500px] xl:max-w-[577px] 2xl:max-w-[649px] 3xl:max-w-[812px]">
              <h1 className="mx-auto max-w-[335px] font-playfair text-[32px] font-[400] italic leading-[1.1] text-[#FFFFFFE0] lg:max-w-[500px] lg:text-[34px] xl:max-w-[577px] xl:text-[42px] 2xl:max-w-[649px] 2xl:text-[48px] 3xl:max-w-[812px] 3xl:text-[60px]">
                {project.title}
              </h1>

              <a
                href="#project-details"
                className="mt-[192px] inline-flex flex-col items-center justify-center gap-2 text-white transition duration-300 hover:opacity-80 lg:mt-[110px] xl:mt-[126px] 2xl:mt-[142px] 3xl:mt-[178px]"
              >
                <span className="text-[14px] font-[400] lg:text-[10px] xl:text-[10px] 2xl:text-[11px] 3xl:text-[14px]">
                  Scroll Down To <br />
                  See the Full Project
                </span>

                <ArrowDown
                  strokeWidth={1.8}
                  className="h-[26px] w-[26px] animate-[scrollDown_1.5s_linear_infinite] lg:h-[18px] lg:w-[18px] xl:h-[21px] xl:w-[21px] 2xl:h-[24px] 2xl:w-[24px] 3xl:h-[30px] 3xl:w-[30px]"
                />

                <style jsx>{`
                  @keyframes scrollDown {
                    0% {
                      transform: translateY(0);
                      opacity: 1;
                    }
                    70% {
                      transform: translateY(20px);
                      opacity: 0;
                    }
                    100% {
                      transform: translateY(0);
                      opacity: 0;
                    }
                  }
                `}</style>
              </a>
            </div>
          </div>
        </section>

        {/* DETAILS SECTION */}
        <section
          id="project-details"
          className="relative overflow-hidden bg-[url('/assets/featuredProjects/SingleprojectMobileBg.png')] bg-cover bg-no-repeat py-[30px] lg:h-auto lg:bg-[url('/assets/featuredProjects/SingleprojectdeskBg.png')] lg:py-[38px] xl:py-[42px] 2xl:py-[48px] 3xl:py-[60px]"
        >
          <div className="relative mx-auto max-w-[335px] lg:max-w-[950px] xl:max-w-[1138px] 2xl:max-w-[1280px] 3xl:max-w-[1600px]">
            {/* Top info */}
            <div className="grid grid-cols-2 gap-[44px] md:grid-cols-2 lg:grid-cols-4 lg:gap-[123px] xl:gap-[165px] 2xl:gap-[185px] 3xl:gap-[232px]">
              <div>
                <h3 className="mb-[5px] border-b border-[#FFFFFF66] pb-[5px] font-playfair text-[18px] italic leading-[1.1] text-[#FFFFFF] lg:mb-[9px] lg:pb-[9px] lg:text-[13px] xl:mb-[11px] xl:pb-[11px] xl:text-[17px] 2xl:mb-[13px] 2xl:pb-[13px] 2xl:text-[19px] 3xl:mb-[16px] 3xl:pb-[16px] 3xl:text-[24px]">
                  Project
                </h3>
                <p className="text-[14px] font-[400] leading-[1.5] text-[#FFFFFFE0] lg:text-[10px] xl:text-[11px] 2xl:text-[14px] 3xl:text-[18px]">
                  {project.project}
                </p>
              </div>

              <div>
                <h3 className="mb-[5px] border-b border-[#FFFFFF66] pb-[5px] font-playfair text-[18px] italic leading-[1.1] text-[#FFFFFF] lg:mb-[9px] lg:pb-[9px] lg:text-[13px] xl:mb-[11px] xl:pb-[11px] xl:text-[17px] 2xl:mb-[13px] 2xl:pb-[13px] 2xl:text-[19px] 3xl:mb-[16px] 3xl:pb-[16px] 3xl:text-[24px]">
                  Type
                </h3>
                <p className="text-[14px] font-[400] leading-[1.5] text-[#FFFFFFE0] lg:text-[10px] xl:text-[11px] 2xl:text-[14px] 3xl:text-[18px]">
                  {project.type}
                </p>
              </div>

              <div>
                <h3 className="mb-[5px] border-b border-[#FFFFFF66] pb-[5px] font-playfair text-[18px] italic leading-[1.1] text-[#FFFFFF] lg:mb-[9px] lg:pb-[9px] lg:text-[13px] xl:mb-[11px] xl:pb-[11px] xl:text-[17px] 2xl:mb-[13px] 2xl:pb-[13px] 2xl:text-[19px] 3xl:mb-[16px] 3xl:pb-[16px] 3xl:text-[24px]">
                  Scope of Work
                </h3>
                <p className="text-[14px] font-[400] leading-[1.5] text-[#FFFFFFE0] lg:text-[10px] xl:text-[11px] 2xl:text-[14px] 3xl:text-[18px]">
                  {project.scopeofWork}
                </p>
              </div>

              <div>
                <h3 className="mb-[5px] border-b border-[#FFFFFF66] pb-[5px] font-playfair text-[18px] italic leading-[1.1] text-[#FFFFFF] lg:mb-[9px] lg:pb-[9px] lg:text-[13px] xl:mb-[11px] xl:pb-[11px] xl:text-[17px] 2xl:mb-[13px] 2xl:pb-[13px] 2xl:text-[19px] 3xl:mb-[16px] 3xl:pb-[16px] 3xl:text-[24px]">
                  Location
                </h3>
                <p className="text-[14px] font-[400] leading-[1.5] text-[#FFFFFFE0] lg:text-[10px] xl:text-[11px] 2xl:text-[14px] 3xl:text-[18px]">
                  {project.location}
                </p>
              </div>
            </div>

            {/* Bottom content */}
            <div className="my-[40px] grid grid-cols-1 items-start gap-[30px] lg:my-[64px] lg:h-auto lg:grid-cols-[451px_347px] lg:gap-[54px] xl:my-[71px] xl:grid-cols-[601px_464px] xl:gap-[72px] 2xl:my-[80px] 2xl:grid-cols-[676px_521px] 2xl:gap-[81px] 3xl:my-[100px] 3xl:grid-cols-[846px_652px] 3xl:gap-[102px]">
              {/* Left */}
              <div className="mt-[17px] max-w-[335px] lg:mt-[21px] lg:max-w-[451px] xl:mt-[28px] xl:max-w-[601px] 2xl:mt-[32px] 2xl:max-w-[676px] 3xl:mt-[40px] 3xl:max-w-[846px]">
                <h2 className="mb-[12px] text-center font-playfair text-[24px] font-[400] italic leading-[1.1] text-[#FFFFFF] lg:mb-[13px] lg:text-left lg:text-[16px] xl:mb-[17px] xl:text-[21px] 2xl:mb-[19px] 2xl:text-[24px] 3xl:mb-[24px] 3xl:text-[30px]">
                  Project overview
                </h2>
                <p className="text-center text-[14px] font-[400] leading-[1.5] text-[#FFFFFFE0] lg:text-left lg:text-[11px] xl:text-[13px] 2xl:text-[14px] 3xl:text-[18px]">
                  {project.description}
                </p>

                <div className="mt-[24px] grid grid-cols-2 gap-x-[44px] gap-y-[22px] md:grid-cols-2 lg:grid-cols-[120px_1fr] lg:gap-x-[0px] lg:gap-y-[12px] xl:grid-cols-[140px_1fr] xl:gap-y-[12px] 2xl:grid-cols-[155px_1fr] 2xl:gap-y-[12px] 3xl:grid-cols-[180px_1fr] 3xl:gap-y-[12px]">
                  {/* Mobile layout */}
                  <div className="lg:hidden">
                    <h3 className="mb-[5px] border-b border-[#FFFFFF66] pb-[5px] font-playfair text-[18px] italic leading-[1.1] text-[#FFFFFF]">
                      Size
                    </h3>
                    <p className="text-[14px] font-[400] leading-[1.5] text-[#FFFFFFE0]">
                      {project.client}
                    </p>
                  </div>

                  <div className="lg:hidden">
                    <h3 className="mb-[5px] border-b border-[#FFFFFF66] pb-[5px] font-playfair text-[18px] italic leading-[1.1] text-[#FFFFFF]">
                      Client
                    </h3>
                    <p className="text-[14px] font-[400] leading-[1.5] text-[#FFFFFFE0]">
                      {project.year}
                    </p>
                  </div>

                  <div className="lg:hidden">
                    <h3 className="mb-[5px] border-b border-[#FFFFFF66] pb-[5px] font-playfair text-[18px] italic leading-[1.1] text-[#FFFFFF]">
                      Status
                    </h3>
                    <p className="text-[14px] font-[400] leading-[1.5] text-[#FFFFFFE0]">
                      {project.style}
                    </p>
                  </div>
                  <div className="lg:hidden">
                    <h3 className="mb-[5px] border-b border-[#FFFFFF66] pb-[5px] font-playfair text-[18px] italic leading-[1.1] text-[#FFFFFF]">
                      Duration
                    </h3>
                    <p className="text-[14px] font-[400] leading-[1.5] text-[#FFFFFFE0]">
                      {project.style}
                    </p>
                  </div>

                  <div className="lg:hidden">
                    <h3 className="mb-[5px] border-b border-[#FFFFFF66] pb-[5px] font-playfair text-[18px] italic leading-[1.1] text-[#FFFFFF]">
                      Year
                    </h3>
                    <p className="text-[14px] font-[400] leading-[1.5] text-[#FFFFFFE0]">
                      {project.location}
                    </p>
                  </div>

                  {/* Desktop layout */}
                  <h3 className="hidden font-playfair text-[13px] italic leading-[1.1] text-[#FFFFFF] lg:block xl:text-[17px] 2xl:text-[19px] 3xl:text-[24px]">
                    Size
                  </h3>
                  <p className="hidden text-[10px] font-[400] leading-[1.5] text-[#FFFFFFE0] lg:block xl:text-[13px] 2xl:text-[14px] 3xl:text-[18px]">
                    {project.size}
                  </p>

                  <h3 className="hidden font-playfair text-[13px] italic leading-[1.1] text-[#FFFFFF] lg:block xl:text-[17px] 2xl:text-[19px] 3xl:text-[24px]">
                    Client
                  </h3>
                  <p className="hidden text-[10px] font-[400] leading-[1.5] text-[#FFFFFFE0] lg:block xl:text-[13px] 2xl:text-[14px] 3xl:text-[18px]">
                    {project.client}
                  </p>

                  <h3 className="hidden font-playfair text-[13px] italic leading-[1.1] text-[#FFFFFF] lg:block xl:text-[17px] 2xl:text-[19px] 3xl:text-[24px]">
                    Status
                  </h3>
                  <p className="hidden text-[10px] font-[400] leading-[1.5] text-[#FFFFFFE0] lg:block xl:text-[13px] 2xl:text-[14px] 3xl:text-[18px]">
                    {project.status}
                  </p>

                  <h3 className="hidden font-playfair text-[13px] italic leading-[1.1] text-[#FFFFFF] lg:block xl:text-[17px] 2xl:text-[19px] 3xl:text-[24px]">
                    Duration
                  </h3>
                  <p className="hidden text-[10px] font-[400] leading-[1.5] text-[#FFFFFFE0] lg:block xl:text-[13px] 2xl:text-[14px] 3xl:text-[18px]">
                    {project.duration}
                  </p>

                  <h3 className="hidden font-playfair text-[13px] italic leading-[1.1] text-[#FFFFFF] lg:block xl:text-[17px] 2xl:text-[19px] 3xl:text-[24px]">
                    Year
                  </h3>
                  <p className="hidden text-[10px] font-[400] leading-[1.5] text-[#FFFFFFE0] lg:block xl:text-[13px] 2xl:text-[14px] 3xl:text-[18px]">
                    {project.year}
                  </p>
                </div>
              </div>

              {/* Right */}
              <div className="relative w-full overflow-hidden rounded-[12px]">
                <div className="relative aspect-[1.28/1] h-[215px] w-[317px] lg:h-[231px] lg:w-[347px] xl:h-[308px] xl:w-[464px] 2xl:h-[346px] 2xl:w-[521px] 3xl:h-[433px] 3xl:w-[652px]">
                  <Image
                    src={project.thumbnail || project.image}
                    alt={project.title}
                    fill
                    className="rounded-[12px] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <VisualShowcase />
    </div>
  );
}

export default Page;
