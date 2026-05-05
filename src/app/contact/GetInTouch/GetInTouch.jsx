"use client";

import CommonButton from "@/components/ui/CommonAnimatedButton/CommonButton";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import React from "react";
import { FaEnvelope, FaFacebookSquare, FaInstagram, FaPhoneAlt } from "react-icons/fa";

function GetInTouch() {
  return (
    <section className="relative overflow-hidden bg-[url('/assets/contactUs/ContactUsMobileBg.png')] bg-cover bg-no-repeat py-[40px] lg:bg-[url('/assets/contactUs/ContactUsDesktopBg.png')] lg:py-[64px] xl:py-[71px] 2xl:py-[80px] 3xl:py-[100px]">
      <div className="relative z-10 mx-auto w-full bg-[#0D0D0D] px-[20px] py-[60px] lg:max-w-[853px] lg:rounded-[20px] lg:p-[34px] xl:max-w-[1138px] xl:p-[46px] 2xl:max-w-[1280px] 2xl:p-[52px] 3xl:max-w-[1600px] 3xl:p-[65px]">
        {/* FIXED GRID CENTER */}
        <div className="mx-auto grid grid-cols-1 justify-center gap-[40px] lg:grid-cols-[360px_389px] lg:gap-[34px] xl:grid-cols-[480px_520px] xl:gap-[45px] 2xl:grid-cols-[540px_584px] 2xl:gap-[51px] 3xl:grid-cols-[675px_731px] 3xl:gap-[64px]">
          {/* Left Card */}
          <div className="h-[365px] rounded-[13px] border border-[#FFFFFF33] bg-[url('/assets/contactUs/GetInbg.png')] bg-cover bg-center bg-no-repeat p-[20px] lg:h-[325px] lg:p-[16px] xl:h-[434px] xl:p-[21px] 2xl:h-[488px] 2xl:p-[24px] 3xl:h-[610px] 3xl:p-[30px]">
            <div className="mb-[30px] lg:mb-[31px] xl:mb-[42px] 2xl:mb-[48px] 3xl:mb-[60px]">
              <SectionHeader
                titleClass="text-left"
                title="Get In"
                highlight="Touch"
                descClass="text-left"
                description={
                  <>
                    Schedule your consultation in minutes. Share a few details about your project,
                    and our team will confirm your appointment promptly.
                  </>
                }
              />
            </div>

            <div className="mb-[30px] space-y-[16px] lg:mb-[31px] xl:mb-[42px] 2xl:mb-[48px] 3xl:mb-[60px]">
              <div className="flex items-center gap-[5px] lg:gap-[7px] xl:gap-[8px] 2xl:gap-[9px] 3xl:gap-[12px]">
                <svg
                  className="h-[20px] w-[20px] lg:h-[14px] lg:w-[14px] xl:h-[18px] xl:w-[18px] 2xl:h-[21px] 2xl:w-[21px] 3xl:h-[26px] 3xl:w-[26px]"
                  viewBox="0 0 26 26"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M5.37079 21.4828C4.51617 21.4828 3.69655 21.1433 3.09224 20.539C2.48793 19.9347 2.14844 19.115 2.14844 18.2604V7.51923C2.14844 6.66461 2.48793 5.84499 3.09224 5.24068C3.69655 4.63637 4.51617 4.29688 5.37079 4.29688H20.4084C21.2631 4.29688 22.0827 4.63637 22.687 5.24068C23.2913 5.84499 23.6308 6.66461 23.6308 7.51923V18.2604C23.6308 19.115 23.2913 19.9347 22.687 20.539C22.0827 21.1433 21.2631 21.4828 20.4084 21.4828H5.37079ZM8.19035 8.82965C8.08094 8.73622 7.95386 8.66573 7.81668 8.62235C7.6795 8.57897 7.535 8.5636 7.39176 8.57714C7.24852 8.59069 7.10946 8.63287 6.98283 8.70118C6.85621 8.7695 6.7446 8.86256 6.65463 8.97484C6.56467 9.08712 6.49817 9.21633 6.4591 9.3548C6.42003 9.49328 6.40917 9.63819 6.42718 9.78093C6.44519 9.92368 6.49169 10.0614 6.56393 10.1858C6.63617 10.3102 6.73267 10.4189 6.8477 10.5053L10.8756 13.7287C11.4472 14.1863 12.1575 14.4356 12.8896 14.4356C13.6218 14.4356 14.3321 14.1863 14.9036 13.7287L18.9315 10.5064C19.0417 10.4182 19.1334 10.3092 19.2015 10.1856C19.2695 10.062 19.3125 9.92619 19.3281 9.78595C19.3436 9.64571 19.3314 9.50379 19.2921 9.36827C19.2529 9.23276 19.1873 9.10631 19.0991 8.99614C19.0109 8.88598 18.9019 8.79426 18.7783 8.72621C18.6547 8.65817 18.5189 8.61515 18.3787 8.59959C18.2385 8.58403 18.0965 8.59624 17.961 8.63553C17.8255 8.67482 17.699 8.74042 17.5889 8.82858L13.5609 12.0509C13.3704 12.2035 13.1337 12.2866 12.8896 12.2866C12.6456 12.2866 12.4088 12.2035 12.2183 12.0509L8.19035 8.82965Z"
                    fill="#FCEB6A"
                  />
                </svg>
                <span className="text-[14px] text-white/80">info@vertical.com.bd</span>
              </div>

              <div className="flex items-center gap-[5px] lg:gap-[7px] xl:gap-[8px] 2xl:gap-[9px] 3xl:gap-[12px]">
                <svg
                  className="h-[20px] w-[20px] lg:h-[14px] lg:w-[14px] xl:h-[18px] xl:w-[18px] 2xl:h-[21px] 2xl:w-[21px] 3xl:h-[26px] 3xl:w-[26px]"
                  viewBox="0 0 26 26"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M23.3464 17.6294C23.1668 18.9938 22.4967 20.2463 21.4612 21.1529C20.4257 22.0594 19.0956 22.558 17.7194 22.5555C9.72389 22.5555 3.21876 16.0504 3.21876 8.05493C3.21629 6.67868 3.71489 5.34858 4.62142 4.31307C5.52796 3.27756 6.78044 2.60745 8.14493 2.4279C8.48998 2.38576 8.8394 2.45636 9.14103 2.62913C9.44266 2.80191 9.68032 3.0676 9.81854 3.38655L11.9453 8.13448V8.14657C12.0511 8.39071 12.0948 8.65727 12.0725 8.92243C12.0502 9.18758 11.9625 9.44308 11.8174 9.66611C11.7993 9.6933 11.7802 9.71847 11.76 9.74365L9.66347 12.2289C10.4177 13.7615 12.0208 15.3505 13.5736 16.1068L16.0246 14.0213C16.0487 14.0011 16.0739 13.9823 16.1001 13.9649C16.323 13.8163 16.5793 13.7256 16.8461 13.701C17.1128 13.6763 17.3814 13.7186 17.6277 13.824L17.6408 13.83L22.3847 15.9557C22.7042 16.0935 22.9706 16.3309 23.1439 16.6326C23.3173 16.9343 23.3883 17.284 23.3464 17.6294Z"
                    fill="#FCEB6A"
                  />
                </svg>
                <span className="text-[14px] text-white/80">+xxxxxx-xxxx</span>
              </div>
            </div>

            <SectionHeader
              descClass="text-left"
              description={<>Let's connect. Stay updated on my latest work and collaborations.</>}
            />

            <div className="mt-[16px] flex items-center gap-[10px] lg:mt-[14px] lg:gap-[12px] xl:mt-[18px] xl:gap-[15px] 2xl:mt-[21px] 2xl:gap-[17px] 3xl:mt-[26px] 3xl:gap-[22px]">
              <a
                href="#"
                aria-label="Facebook"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] bg-white text-[#1877F2] transition duration-300 hover:scale-105"
              >
                <FaFacebookSquare className="text-[22px]" />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] bg-white text-[#E4405F] transition duration-300 hover:scale-105"
              >
                <FaInstagram className="text-[22px]" />
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="flex flex-col justify-center">
            <form className="w-full">
              <div className="grid grid-cols-1 gap-x-7 gap-y-[16px] md:grid-cols-2 lg:gap-x-8 lg:gap-y-[13px] xl:gap-y-[17px] 2xl:gap-y-[19px] 3xl:gap-y-[24px]">
                {/* Name */}
                <div>
                  <label className="mb-[16px] block text-[16px] font-[600] leading-[37px] text-[#FFFFFF] lg:mb-[8px] lg:text-[12px] xl:mb-[11px] xl:text-[13px] 2xl:mb-[13px] 2xl:text-[14px] 3xl:mb-[16px] 3xl:text-[18px]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="abc abc"
                    className="w-full border-b border-[#FFFFFF80] bg-transparent pb-3 text-[14px] leading-[1.2] text-[#FFFFFFE0] outline-none placeholder:text-[#FFFFFF80] lg:text-[12px] 2xl:text-[13px] 3xl:text-[14px]"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="mb-[16px] block text-[16px] font-[600] leading-[37px] text-[#FFFFFF] lg:mb-[8px] lg:text-[12px] xl:mb-[11px] xl:text-[13px] 2xl:mb-[13px] 2xl:text-[14px] 3xl:mb-[16px] 3xl:text-[18px]">
                    Your Email
                  </label>
                  <input
                    type="email"
                    placeholder="abc@gmail.com"
                    className="w-full border-b border-[#FFFFFF80] bg-transparent pb-3 text-[14px] leading-[1.2] text-[#FFFFFFE0] outline-none placeholder:text-[#FFFFFF80] lg:text-[12px] 2xl:text-[13px] 3xl:text-[14px]"
                  />
                </div>

                {/* Subject */}
                <div className="md:col-span-2">
                  <label className="mb-[16px] block text-[16px] font-[600] leading-[37px] text-[#FFFFFF] lg:mb-[8px] lg:text-[12px] xl:mb-[11px] xl:text-[13px] 2xl:mb-[13px] 2xl:text-[14px] 3xl:mb-[16px] 3xl:text-[18px]">
                    Your Subject
                  </label>
                  <input
                    type="text"
                    placeholder="abc abc abc abc"
                    className="w-full border-b border-[#FFFFFF80] bg-transparent pb-3 text-[14px] leading-[1.2] text-[#FFFFFFE0] outline-none placeholder:text-[#FFFFFF80] lg:text-[12px] 2xl:text-[13px] 3xl:text-[14px]"
                  />
                </div>

                {/* Message */}
                <div className="md:col-span-2">
                  <label className="mb-[16px] block text-[16px] font-[600] leading-[37px] text-[#FFFFFF] lg:mb-[8px] lg:text-[12px] xl:mb-[11px] xl:text-[13px] 2xl:mb-[13px] 2xl:text-[14px] 3xl:mb-[16px] 3xl:text-[18px]">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Write here your message"
                    className="h-[50px] w-full resize-none border-b border-[#FFFFFF80] bg-transparent pb-3 text-[14px] text-[#FFFFFFE0] outline-none placeholder:text-[#FFFFFF80] lg:h-[80px] xl:h-[106px] 2xl:h-[120px] 3xl:h-[150px]"
                  />
                </div>
              </div>

              <div className="mt-[18px] lg:mt-[21px] xl:mt-[28px] 2xl:mt-[32px] 3xl:mt-[40px]">
                <CommonButton
                  text="Submit Now"
                  hoverText="Submit Now"
                  bgColor="#FCEB6A"
                  hoverBgColor="#FFFFFF"
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GetInTouch;
