"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import architectureJournalData from "@/app/(Home)/components/ArchitectureJournal/data";
import ArchitectureJournal from "@/app/(Home)/components/ArchitectureJournal/ArchitectureJournal";

export default function BlogDetails() {
  const { slug } = useParams();

  const blog = architectureJournalData.find((item) => item.slug === slug);

  if (!blog) {
    return <div className="py-20 text-center text-white">Blog not found</div>;
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  const shareUrl = `${siteUrl}/blog/${blog?.slug || ""}`;

  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    shareUrl,
  )}`;

  const xUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
    shareUrl,
  )}&text=${encodeURIComponent(blog?.title || "")}`;

  const content = blog.content || "";
  const words = content.trim().split(/\s+/).filter(Boolean);

  let firstParagraph = content;
  let secondParagraph = "";

  if (words.length > 120) {
    const splitIndex = Math.ceil(words.length / 2);
    firstParagraph = words.slice(0, splitIndex).join(" ");
    secondParagraph = words.slice(splitIndex).join(" ");
  }

  return (
    <div className="text-white">
      {/*  HERO SECTION  */}
      <section className="relative h-[573px] w-full overflow-hidden lg:h-[500px] xl:h-[569px] 2xl:h-[640px] 3xl:h-[800px]">
        {/* Hero Image */}
        <div className="absolute inset-0">
          <Image
            src={blog.desktopCoverImage}
            alt={blog.title}
            fill
            priority
            className="hidden object-cover lg:block"
          />
          <Image
            src={blog.mobileCoverImage}
            alt={blog.title}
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
              {blog.title}
            </h1>

            <a
              href="#blog-content"
              className="mt-[192px] inline-flex flex-col items-center justify-center gap-2 text-white transition duration-300 hover:opacity-80 lg:mt-[110px] xl:mt-[126px] 2xl:mt-[142px] 3xl:mt-[178px]"
            >
              <span className="text-[14px] font-[400] lg:text-[10px] xl:text-[10px] 2xl:text-[11px] 3xl:text-[14px]">
                Scroll Down To Read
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

      {/* CONTENT SECTION */}
      <section
        id="blog-content"
        className="overflow-hidden bg-[url('/assets/architectureJournal/BlogdatilsMobileBg.png')] bg-cover bg-no-repeat lg:bg-[url('/assets/architectureJournal/BlogdatilsDesktopBg.png')]"
      >
        <div className="relative z-10 mx-auto max-w-[311px] py-[60px] lm:max-w-[341px] lg:max-w-[950px] lg:py-[60px] xl:max-w-[1138px] xl:py-[71px] 2xl:max-w-[1280px] 2xl:py-[80px] 3xl:max-w-[1600px] 3xl:py-[100px]">
          <div className="grid grid-cols-1 gap-[40px] lg:grid-cols-[520px_340px] lg:gap-[80px] xl:grid-cols-[658px_370px] xl:gap-[109px] 2xl:grid-cols-[740px_416px] 2xl:gap-[123px] 3xl:grid-cols-[925px_521px] 3xl:gap-[154px]">
            {/* Left Content */}
            <div className="mx-auto w-[311px] lm:w-[341px] lg:w-[520px] xl:w-[658px] 2xl:w-[740px] 3xl:w-[925px]">
              <h2 className="mb-[12px] text-center font-playfair text-[24px] font-[400] italic leading-[1.1] text-[#FFFFFF] lg:mb-[21px] lg:text-left lg:text-[24px] xl:mb-[28px] xl:text-[32px] 2xl:mb-[32px] 2xl:text-[37px] 3xl:mb-[40px] 3xl:text-[46px]">
                {blog.subtitle || "Introduction to Sustainable Design"}
              </h2>

              <div className="text-center text-[14px] font-[400] leading-[1.5] text-[#FFFFFFE0] lg:text-left lg:text-[9px] xl:text-[13px] 2xl:text-[14px] 3xl:text-[18px]">
                {(() => {
                  const content = blog.content || "";

                  const charsPerLine = 100;

                  const splitIndex = charsPerLine * 7;

                  let firstPart = content;
                  let secondPart = "";

                  if (content.length > splitIndex) {
                    firstPart = content.slice(0, splitIndex);
                    secondPart = content.slice(splitIndex);
                  }

                  return (
                    <div>
                      <p className="m-0">{firstPart}</p>

                      {secondPart && (
                        <p className="m-0 mt-[14px] lg:mt-[12px] xl:mt-[17px] 2xl:mt-[19px] 3xl:mt-[24px]">
                          {secondPart}
                        </p>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* Right Sidebar */}
            <aside className="mx-auto w-[311px] lm:w-[341px] lg:w-[340px] xl:w-[370px] 2xl:w-[416px] 3xl:w-[521px]">
              {/* Details */}
              <div className="mb-[29px] lg:mb-[26px] xl:mb-[35px] 2xl:mb-[40px] 3xl:mb-[50px]">
                <h3 className="mb-[10px] font-playfair text-[20px] font-[400] italic text-[#FFFFFF] lg:mb-[16px] lg:text-[12px] xl:text-[17px] 2xl:text-[19px] 3xl:text-[24px]">
                  Details
                </h3>

                <div className="border-t border-[#FFFFFF66] pt-5">
                  <div className="mb-[7px] flex items-start gap-6 lg:mb-[10px] 3xl:mb-[12px]">
                    <span className="text-[14px] font-[400] leading-[1.5] text-[#FFFFFFE0] lg:text-[9px] xl:text-[13px] 2xl:text-[14px] 3xl:text-[18px]">
                      Date:
                    </span>
                    <span className="text-[14px] font-[300] text-[#FFFFFFE0] lg:text-[9px] xl:text-[13px] 2xl:text-[14px] 3xl:text-[18px]">
                      {blog.date}
                    </span>
                  </div>

                  <div className="flex items-start lg:gap-[9px] xl:gap-[10px] 2xl:gap-[13px] 3xl:gap-[17px]">
                    <span className="text-[14px] font-[400] text-[#FFFFFFE0] lg:text-[9px] xl:text-[13px] 2xl:text-[14px] 3xl:text-[18px]">
                      Category:
                    </span>
                    <span className="text-[14px] font-[300] text-[#FFFFFFE0] lg:text-[9px] xl:text-[13px] 2xl:text-[14px] 3xl:text-[18px]">
                      {blog.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Author */}
              <div className="mb-[29px] lg:mb-[26px] xl:mb-[35px] 2xl:mb-[40px] 3xl:mb-[50px]">
                <h3 className="mb-[10px] font-playfair text-[20px] font-[400] italic text-[#FFFFFF] lg:mb-[16px] lg:text-[12px] xl:text-[17px] 2xl:text-[19px] 3xl:text-[24px]">
                  Author
                </h3>

                <div className="border-t border-[#FFFFFF66] pt-5">
                  <div className="mb-4 flex items-center gap-4">
                    <div className="relative h-[32px] w-[32px] overflow-hidden rounded-full lg:h-[25px] lg:w-[25px] xl:h-[34px] xl:w-[34px] 2xl:h-[38px] 2xl:w-[38px] 3xl:h-[48px] 3xl:w-[48px]">
                      <Image
                        src={blog.author.image}
                        alt={blog.author.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div>
                      <p className="text-[14px] font-[400] text-[#FFFFFFE0] lg:text-[9px] xl:text-[13px] 2xl:text-[14px] 3xl:text-[18px]">
                        {blog.author.name}
                      </p>
                    </div>
                  </div>

                  <p className="text-[14px] leading-[1.5] text-[#FFFFFFE0] lg:text-[16px]">
                    {blog.author.bio}
                  </p>
                </div>
              </div>

              {/* Share */}
              <div className="mb-[29px] lg:mb-[26px] xl:mb-[35px] 2xl:mb-[40px] 3xl:mb-[50px]">
                <h3 className="mb-[10px] font-playfair text-[20px] font-[400] italic text-[#FFFFFF] lg:mb-[16px] lg:text-[12px] xl:text-[17px] 2xl:text-[19px] 3xl:text-[24px]">
                  Share
                </h3>

                <div className="border-t border-[#FFFFFF66] pt-5">
                  <div className="flex flex-wrap items-center gap-[36px] text-[14px] lg:gap-[27px] lg:text-[9px] xl:gap-[37px] xl:text-[13px] 2xl:gap-[41px] 2xl:text-[14px] 3xl:gap-[52px] 3xl:text-[18px]">
                    <Link
                      href={linkedinUrl}
                      target="_blank"
                      className="flex items-center gap-[6px]"
                    >
                      <span>
                        <svg
                          className="h-[24px] w-[24px] lg:h-[21px] lg:w-[21px] xl:h-[28px] xl:w-[28px] 2xl:h-[32px] 2xl:w-[32px] 3xl:h-[40px] 3xl:w-[40px]"
                          viewBox="0 0 40 40"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect width="40" height="40" rx="10" fill="#121212" />
                          <rect
                            x="0.5"
                            y="0.5"
                            width="39"
                            height="39"
                            rx="9.5"
                            stroke="white"
                            stroke-opacity="0.2"
                          />
                          <g clip-path="url(#clip0_376_1558)">
                            <path
                              d="M28.5195 10H11.4766C10.6602 10 10 10.6445 10 11.4414V28.5547C10 29.3516 10.6602 30 11.4766 30H28.5195C29.3359 30 30 29.3516 30 28.5586V11.4414C30 10.6445 29.3359 10 28.5195 10ZM15.9336 27.043H12.9648V17.4961H15.9336V27.043ZM14.4492 16.1953C13.4961 16.1953 12.7266 15.4258 12.7266 14.4766C12.7266 13.5273 13.4961 12.7578 14.4492 12.7578C15.3984 12.7578 16.168 13.5273 16.168 14.4766C16.168 15.4219 15.3984 16.1953 14.4492 16.1953ZM27.043 27.043H24.0781V22.4023C24.0781 21.2969 24.0586 19.8711 22.5352 19.8711C20.9922 19.8711 20.7578 21.0781 20.7578 22.3242V27.043H17.7969V17.4961H20.6406V18.8008H20.6797C21.0742 18.0508 22.043 17.2578 23.4844 17.2578C26.4883 17.2578 27.043 19.2344 27.043 21.8047V27.043Z"
                              fill="#FCEB6A"
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_376_1558">
                              <rect
                                width="20"
                                height="20"
                                fill="white"
                                transform="translate(10 10)"
                              />
                            </clipPath>
                          </defs>
                        </svg>
                      </span>
                      LinkedIn
                    </Link>

                    <button
                      onClick={async () => {
                        if (navigator.share) {
                          await navigator.share({
                            title: blog.title,
                            text: blog.title,
                            url: shareUrl,
                          });
                        } else {
                          alert("Sharing not supported on this device");
                        }
                      }}
                      className="flex items-center gap-[6px]"
                    >
                      <span>
                        <svg
                          className="h-[24px] w-[24px] lg:h-[21px] lg:w-[21px] xl:h-[28px] xl:w-[28px] 2xl:h-[32px] 2xl:w-[32px] 3xl:h-[40px] 3xl:w-[40px]"
                          viewBox="0 0 40 40"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect width="40" height="40" rx="10" fill="#121212" />
                          <rect
                            x="0.5"
                            y="0.5"
                            width="39"
                            height="39"
                            rx="9.5"
                            stroke="white"
                            strokeOpacity="0.2"
                          />
                          <path
                            d="M20.0048 17.2255C18.4692 17.2255 17.2312 18.4755 17.2312 19.9993C17.2312 21.5232 18.4811 22.7732 20.0048 22.7732C21.5286 22.7732 22.7785 21.5232 22.7785 19.9993C22.7785 18.4755 21.5286 17.2255 20.0048 17.2255ZM28.3378 19.9993C28.3378 18.8446 28.3378 17.7136 28.2783 16.5589C28.2188 15.2255 27.9092 14.0351 26.9331 13.0708C25.957 12.0946 24.7784 11.7851 23.4452 11.7255C22.2904 11.666 21.1595 11.666 20.0048 11.666C18.8501 11.666 17.7192 11.666 16.5645 11.7255C15.2312 11.7851 14.0408 12.0946 13.0766 13.0708C12.1004 14.047 11.7909 15.2255 11.7314 16.5589C11.6719 17.7136 11.6719 18.8446 11.6719 19.9993C11.6719 21.1541 11.6719 22.2851 11.7314 23.4398C11.7909 24.7732 12.1004 25.9636 13.0766 26.9279C14.0527 27.9041 15.2312 28.2136 16.5645 28.2732C17.7192 28.3327 18.8501 28.3327 20.0048 28.3327C21.1595 28.3327 22.2904 28.3327 23.4452 28.2732C24.7784 28.2136 25.9689 27.9041 26.9331 26.9279C27.9092 25.9517 28.2188 24.7732 28.2783 23.4398C28.3497 22.297 28.3378 21.1541 28.3378 19.9993ZM20.0048 24.2732C17.6359 24.2732 15.7312 22.3684 15.7312 19.9993C15.7312 17.6303 17.6359 15.7255 20.0048 15.7255C22.3738 15.7255 24.2785 17.6303 24.2785 19.9993C24.2785 22.3684 22.3738 24.2732 20.0048 24.2732ZM24.457 16.547C23.9094 16.547 23.4571 16.1065 23.4571 15.547C23.4571 14.9874 23.8975 14.547 24.457 14.547C25.0165 14.547 25.457 14.9874 25.457 15.547C25.46 15.6774 25.4362 15.807 25.387 15.9278C25.3379 16.0486 25.2645 16.1581 25.1713 16.2493C25.08 16.3425 24.9706 16.416 24.8498 16.4651C24.7289 16.5143 24.5993 16.5381 24.4689 16.5351L24.457 16.547Z"
                            fill="#FCEB6A"
                          />
                        </svg>
                      </span>
                      Instagram
                    </button>

                    <Link href={xUrl} target="_blank" className="flex items-center gap-[6px]">
                      <span>
                        <svg
                          className="h-[24px] w-[24px] lg:h-[21px] lg:w-[21px] xl:h-[28px] xl:w-[28px] 2xl:h-[32px] 2xl:w-[32px] 3xl:h-[40px] 3xl:w-[40px]"
                          viewBox="0 0 40 40"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect width="40" height="40" rx="10" fill="#121212" />
                          <rect
                            x="0.5"
                            y="0.5"
                            width="39"
                            height="39"
                            rx="9.5"
                            stroke="white"
                            stroke-opacity="0.2"
                          />
                          <path
                            d="M11.7781 11.666H16.6844L21.0521 17.9129L26.2969 11.666H27.8646L21.651 18.7702L28.3385 28.3327H23.4323L18.8708 21.8098L13.2385 28.3327H11.6719L18.2729 20.9546L11.7781 11.666Z"
                            fill="#FCEB6A"
                          />
                        </svg>
                      </span>
                      X
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* RELATED SECTION */}
      <ArchitectureJournal />
    </div>
  );
}
