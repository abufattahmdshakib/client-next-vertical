"use client";

import { useState } from "react";

export default function CommonButton({
  text = "",
  hoverText = "",
  bgColor = "#FFFFFF",
  hoverBgColor = "#FCEB6A",
}) {
  const [hover, setHover] = useState(false);

  return (
    <button
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="relative flex items-center gap-[6px] overflow-hidden rounded-full py-[10px] pl-[14px] pr-[12px] transition-all duration-300 lg:gap-[4px] lg:py-[5px] lg:pl-[9px] lg:pr-[8px] xl:gap-[5px] xl:py-[7px] xl:pl-[11px] xl:pr-[10px] 2xl:gap-[6px] 2xl:py-[8px] 2xl:pl-[13px] 2xl:pr-[11px] 3xl:gap-[8px] 3xl:py-[10px] 3xl:pl-[16px] 3xl:pr-[14px]"
      style={{
        backgroundColor: hover ? hoverBgColor : bgColor,
        color: "#000000",
      }}
    >
      {/* TEXT SWAP */}
      <div className="relative flex items-center overflow-hidden text-[16px] font-[500] text-[#000000] lg:text-[12px] xl:text-[13px] 2xl:text-[14px] 3xl:text-[18px]">
        <span
          className={`block transition-all duration-500 ${
            hover ? "-translate-y-6 opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          {text}
        </span>

        <span
          className={`absolute left-0 top-0 transition-all duration-500 ${
            hover ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          {hoverText}
        </span>
      </div>

      {/* ICON SWAP */}
      <div className="relative flex h-5 w-5 items-center justify-center overflow-hidden lg:h-4 lg:w-4 xl:h-4 xl:w-4 2xl:h-5 2xl:w-5 3xl:h-6 3xl:w-6">
        <span
          className={`absolute flex items-center justify-center transition-all duration-500 ${
            hover ? "translate-x-6 opacity-0" : "translate-x-0 opacity-100"
          }`}
        >
          <svg
            className="h-5 w-5 lg:h-4 lg:w-4 xl:h-4 xl:w-4 2xl:h-5 2xl:w-5 3xl:h-6 3xl:w-6"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clip-path="url(#clip0_726_730)">
              <path
                d="M4.99219 11.8477L19.3132 11.8477M19.3132 11.8477L12.1527 4.68713M19.3132 11.8477L12.1527 19.0082"
                stroke="black"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_726_730">
                <rect
                  width="24"
                  height="24"
                  fill="white"
                  transform="translate(1.04908e-06 24) rotate(-90)"
                />
              </clipPath>
            </defs>
          </svg>
        </span>

        <span
          className={`absolute flex items-center justify-center transition-all duration-500 ${
            hover ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"
          }`}
        >
          <svg
            className="h-5 w-5 lg:h-4 lg:w-4 xl:h-4 xl:w-4 2xl:h-5 2xl:w-5 3xl:h-6 3xl:w-6"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clip-path="url(#clip0_726_730)">
              <path
                d="M4.99219 11.8477L19.3132 11.8477M19.3132 11.8477L12.1527 4.68713M19.3132 11.8477L12.1527 19.0082"
                stroke="black"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_726_730">
                <rect
                  width="24"
                  height="24"
                  fill="white"
                  transform="translate(1.04908e-06 24) rotate(-90)"
                />
              </clipPath>
            </defs>
          </svg>
        </span>
      </div>
    </button>
  );
}
