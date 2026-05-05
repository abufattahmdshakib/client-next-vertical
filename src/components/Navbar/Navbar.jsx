"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { MdClose } from "react-icons/md";
import { Heart } from "lucide-react";
import CommonButton from "../ui/CommonAnimatedButton/CommonButton";

export default function Navbar() {
  const hamburger = "/assets/hero/openMenu.svg";
  const MobileImage = "/logo.svg";
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMenuVisible, setIsMenuVisible] = useState(false);

  const openMenu = () => {
    setIsMenuVisible(true);
    requestAnimationFrame(() => {
      setIsMobileMenuOpen(true);
    });
  };

  const closeMenu = () => {
    setIsMobileMenuOpen(false);
    setTimeout(() => {
      setIsMenuVisible(false);
    }, 500);
  };

  useEffect(() => {
    if (isMenuVisible) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuVisible]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMenuVisible(false);
    document.body.style.overflow = "";
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = useMemo(() => {
    return (href) => pathname === href;
  }, [pathname]);

  const menu = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: "Blogs", path: "/blogs" },
    { name: "Awards", path: "/awards" },
  ];

  const mobileItems = menu.map((item, index) => ({
    id: index + 1,
    label: item.name,
    href: item.path,
  }));

  const [showNavbar, setShowNavbar] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNavbar(true);
    }, 2450);

    return () => clearTimeout(timer);
  }, []);

  return (
    <nav
      className={`fixed left-0 right-0 z-[99999] transition-all duration-700 ${
        showNavbar ? "opacity-100" : "opacity-0"
      } ${
        scrolled
          ? "top-0 bg-[#03121D] py-[20px] shadow-sm backdrop-blur-[100px] lg:bg-[#03121D]/60 lg:py-[11px] xl:py-[14px] 2xl:py-[16px] 3xl:py-[20px]"
          : "top-[15px] lg:top-[21px] lg:bg-transparent xl:top-[28px] 2xl:top-[32px] 3xl:top-[40px]"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[335px] items-center justify-between lm:max-w-[345px] lg:max-w-[950px] xl:max-w-[1138px] 2xl:max-w-[1280px] 3xl:max-w-[1600px]">
        {/* LEFT: Logo + Text */}
        <Link href="/" className="flex items-center gap-[9px]">
          <div className="relative h-[30px] w-[30px] lg:h-[16px] lg:w-[16px] xl:h-[21px] xl:w-[21px] 2xl:h-[24px] 2xl:w-[24px] 3xl:h-[30px] 3xl:w-[30px]">
            <Image src="/logo.svg" alt="Vertical Architects Logo" fill className="object-contain" />
          </div>

          <span className="w-[94px] text-[16px] font-[400] leading-[1] text-[#FFFFFF] lg:w-[180px] lg:text-[10px] xl:text-[14px] 2xl:text-[16px] 3xl:text-[20px]">
            Vertical Architects
          </span>
        </Link>

        {/* CENTER: Menu */}
        <div className="hidden items-center font-[500] lg:flex lg:gap-[26px] lg:text-[12px] xl:gap-[35px] xl:text-[13px] 2xl:gap-[40px] 2xl:text-[14px] 3xl:gap-[50px] 3xl:text-[18px]">
          {menu
            .filter((item) => item.name !== "Home")
            .map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`transition ${
                  pathname === item.path
                    ? "text-[#FCEB6A]"
                    : "text-[#FFFFFF] hover:text-[#FFFFFF]/80"
                }`}
              >
                {item.name}
              </Link>
            ))}
        </div>

        {/* RIGHT: Contact */}
        <div className="hidden lg:block">
          <Link href="/contact">
            <CommonButton text="Contact Us" hoverText="Contact Us" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button onClick={openMenu} className="flex lg:hidden" aria-label="Open menu">
          <svg
            width="34"
            height="29"
            viewBox="0 0 34 29"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <line
              x1="1.125"
              y1="9.875"
              x2="32.875"
              y2="9.875"
              stroke="white"
              stroke-width="2.25"
              stroke-linecap="round"
            />
            <line
              x1="1.125"
              y1="17.875"
              x2="32.875"
              y2="17.875"
              stroke="white"
              stroke-width="2.25"
              stroke-linecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuVisible &&
        typeof window !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-[100000000] lg:hidden">
            <div className="absolute inset-0 bg-black/40" onClick={closeMenu} />

            <div
              className={`absolute inset-y-0 right-0 w-full bg-[url('/assets/navbar/navbarMobilebg.webp')] bg-cover bg-no-repeat transition-transform duration-500 ease-in-out ${
                isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
              }`}
            >
              <div className="flex h-[64px] items-center justify-between bg-[#03121D] px-[20px] py-[15px]">
                <Link className="flex items-center gap-2" href="/" onClick={closeMenu}>
                  <Image src={MobileImage} alt="Logo" width={30} height={30} />
                  <span className="w-[94px] text-[16px] font-[400] text-[#FFFFFF]">
                    Vertical Architects
                  </span>
                </Link>

                <button onClick={closeMenu} aria-label="Close menu">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="40" height="40" rx="10" fill="#0D0D0D" />
                    <rect
                      x="0.5"
                      y="0.5"
                      width="39"
                      height="39"
                      rx="9.5"
                      stroke="white"
                      stroke-opacity="0.1"
                    />
                    <path
                      d="M25.5 14.5L14.5 25.5M14.5 14.5L25.5 25.5"
                      stroke="white"
                      stroke-width="2.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </button>
              </div>

              <div className="flex h-full flex-col pt-[60px]">
                <nav className="text-center">
                  {mobileItems.map((item) => (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={closeMenu}
                      className={`block py-[18px] text-[18px] font-[400] ${
                        isActive(item.href) ? "text-[#FCEB6A]" : "text-[#ECF6F8]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="mb-[25px] mt-[62px] flex justify-center lm:mt-[192px]">
                  <Link href="/contact" onClick={closeMenu}>
                    <CommonButton text="Contact Us" hoverText="Contact Us" />
                  </Link>
                </div>

                <div className="mt-auto pb-24 text-center text-[14px]">
                  <p className="text-[14px] font-[400] uppercase leading-[25px] text-[#F9F9F9]">
                    Copyright © {new Date().getFullYear()} Vertical architecture
                  </p>
                  <p className="mt-[10px] flex items-center justify-center gap-1 text-[14px] font-[400] text-[#F9F9F9]">
                    Made with
                    <Heart className="h-4 w-4 fill-[#FCEB6A] text-[#FCEB6A]" />
                    by{" "}
                    <Link className="text-[#FCEB6A]" href="https://antopolis.io" target="_blank">
                      Antopolis
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </nav>
  );
}
