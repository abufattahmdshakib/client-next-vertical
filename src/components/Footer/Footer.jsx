import Image from "next/image";
import Link from "next/link";

const socialIcons = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: "/assets/footer/face.png",
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: "/assets/footer/instra.png",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: "/assets/footer/Linkdine.png",
  },
];

export default function Footer() {
  return (
    <footer className="h-[774px] w-full overflow-hidden bg-[url('/assets/footer/FooterMobileBg.png')] bg-cover bg-center bg-no-repeat text-[#FFFFFF] lm:h-[950px] md:h-[1450px] lg:h-[480px] lg:bg-[url('/assets/footer/footerDeskBg.png')] xl:h-[550px] 2xl:h-[620px] 3xl:h-[774px]">
      {/* Footer content */}
      <div className="mx-auto mt-[150px] max-w-[338px] lm:mt-[180px] lg:mt-[260px] lg:max-w-[950px] xl:mt-[309px] xl:max-w-[1138px] 2xl:mt-[348px] 2xl:max-w-[1280px] 3xl:mt-[435px] 3xl:max-w-[1600px]">
        <div className="flex flex-col gap-[61px] lm:gap-[130px] lg:flex-row lg:justify-between lg:gap-[237px] xl:gap-[290px] 2xl:gap-[325px] 3xl:gap-[407px]">
          {/* Column 1 */}
          <div className="flex w-full lg:max-w-[400px] lg:gap-[120px] xl:max-w-[437px] xl:gap-[156px] 2xl:max-w-[492px] 2xl:gap-[176px] 3xl:max-w-[615px] 3xl:gap-[220px]">
            {/* left side */}
            <div>
              <ul className="space-y-[24px] text-center text-[16px] font-[300] leading-[1] lg:space-y-[12px] lg:text-left lg:text-[14px] xl:space-y-[14px] xl:text-[14px] 2xl:space-y-[16px] 2xl:text-[16px] 3xl:space-y-[20px] 3xl:text-[20px]">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/projects">Projects</Link>
                </li>
                <li>
                  <Link href="#architecture-process">Architecture Process</Link>
                </li>
                <li>
                  <Link href="#our-vision">Our Vision</Link>
                </li>
                <li>
                  <Link href="#testimonial">Testimonial</Link>
                </li>
                <li>
                  <Link href="#about-us">About Us</Link>
                </li>
              </ul>
            </div>

            {/* right side */}
            <div className="ml-auto text-center lg:text-left">
              <h3 className="mb-[20px] text-[20px] font-[500] lg:text-[14px] xl:text-[14px] 2xl:text-[16px] 3xl:text-[20px]">
                Our Services
              </h3>
              <ul className="space-y-[20px] text-[16px] font-[300] leading-[1] lg:text-[12px] xl:text-[13px] 2xl:text-[14px] 3xl:text-[18px]">
                <li>
                  <Link href="/#our-services">Architecture</Link>
                </li>
                <li>
                  <Link href="/#our-services">Design & Planning</Link>
                </li>
                <li>
                  <Link href="/#our-services">Sustainability</Link>
                </li>
                <li>
                  <Link href="/#our-services">Landscaping</Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 2 */}
          <div className="w-full lg:max-w-[400px] xl:max-w-[437px] 2xl:max-w-[492px] 3xl:max-w-[615px]">
            <h3 className="mb-[30px] text-center text-[20px] font-[500] lg:text-left lg:text-[16px] xl:text-[18px] 2xl:text-[21px] 3xl:text-[26px]">
              Contact information
            </h3>

            <div className="flex w-full lg:gap-[120px] xl:gap-[156px] 2xl:gap-[176px] 3xl:gap-[220px]">
              <div>
                <p className="mb-[30px] text-center text-[18px] font-[400] leading-[1] lg:mb-[12px] lg:text-left lg:text-[12px] xl:mb-[14px] xl:text-[14px] 2xl:mb-[16px] 2xl:text-[16px] 3xl:mb-[20px] 3xl:text-[20px]">
                  Phone
                </p>

                <ul className="space-y-[24px] text-center text-[14px] font-[400] leading-[1] lg:space-y-[12px] lg:text-left lg:text-[10px] xl:space-y-[14px] xl:text-[11px] 2xl:space-y-[16px] 2xl:text-[13px] 3xl:space-y-[20px] 3xl:text-[16px]">
                  <li>
                    <a href="tel:01912134545" className="transition hover:text-[#e8d45a]">
                      0191 213 4545
                    </a>
                  </li>
                  <li>
                    <a href="tel:01720906006" className="transition hover:text-[#e8d45a]">
                      0172 090 6006
                    </a>
                  </li>
                  <li>
                    <a href="tel:01720906006" className="transition hover:text-[#e8d45a]">
                      0172 090 6006
                    </a>
                  </li>
                </ul>
              </div>

              <div className="ml-auto flex flex-col justify-start">
                <div className="text-center lg:mb-[16px] lg:text-left xl:mb-[19px] 2xl:mb-[22px] 3xl:mb-[28px]">
                  <p className="mb-[30px] text-[16px] font-[400] leading-[100%] lg:mb-[10px] lg:text-[14px] xl:mb-[11px] xl:text-[14px] 2xl:mb-[13px] 2xl:text-[16px] 3xl:mb-[16px] 3xl:text-[20px]">
                    Email
                  </p>

                  <a
                    href="mailto:verticalarchitects.aa@gmail.com"
                    className="break-all text-[14px] font-[400] leading-[1.2] transition hover:text-[#e8d45a] lg:text-[10px] lg:leading-[1] xl:text-[11px] 2xl:text-[13px] 3xl:text-[16px]"
                  >
                    verticalarchitects.aa@gmail.com
                  </a>
                </div>

                <div>
                  <p className="mb-[24px] mt-[24px] text-center text-[16px] font-[400] leading-[100%] lg:mb-[12px] lg:mt-0 lg:text-left lg:text-[14px] xl:mb-[14px] xl:text-[14px] 2xl:mb-[16px] 2xl:text-[16px] 3xl:mb-[20px] 3xl:text-[20px]">
                    Social Media
                  </p>

                  <div className="flex items-center justify-center gap-4 lg:justify-start">
                    {socialIcons.map((item) => (
                      <Link key={item.name} href={item.href} target="_blank">
                        <Image
                          src={item.icon}
                          alt={item.name}
                          width={42}
                          height={42}
                          className="h-[26px] w-[26px] object-contain lg:h-[18px] lg:w-[18px] xl:h-[21px] xl:w-[21px] 2xl:h-[24px] 2xl:w-[24px] 3xl:h-[30px] 3xl:w-[30px]"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-[58px] lm:mt-[120px] lg:mt-[30px] xl:mt-[38px] 2xl:mt-[45px] 3xl:mt-[70px]">
        <div className="mx-auto flex max-w-[343px] flex-col items-center justify-between text-[16px] font-[300] leading-[100%] lg:max-w-[950px] lg:flex-row lg:items-end lg:text-[10px] xl:max-w-[1138px] xl:text-[11px] 2xl:max-w-[1280px] 2xl:text-[14px] 3xl:max-w-[1600px] 3xl:text-[16px]">
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> VERTICAL ARCHITECTURE
          </p>

          <p className="mt-3 lg:mt-0">
            Made with <span className="text-[#FCEB6A]">♥</span> by{" "}
            <Link
              href="https://antopolis.io"
              target="_blank"
              className="text-[#FCEB6A] hover:underline"
            >
              Antopolis
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
