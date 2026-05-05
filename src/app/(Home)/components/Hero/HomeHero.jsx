"use client";

import CommonButton from "@/components/ui/CommonAnimatedButton/CommonButton";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export default function HomeHero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-[url('/assets/hero/desktopHeroBg1.png')] bg-cover bg-center bg-no-repeat">
      {/* Image 1 */}
      <motion.div
        initial={{ y: -460, opacity: 1 }}
        animate={{ y: 460, opacity: 0 }}
        transition={{ duration: 1, delay: 0.9, ease: "easeInOut" }}
        className="absolute top-32 z-10"
      >
        <Image
          src="/assets/hero/Rectangle.png"
          alt="layer2"
          width={1920}
          height={1489}
          className="object-contain"
          priority
        />
      </motion.div>

      {/* Image 2 */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{
          duration: 1.1,
          delay: 0.9,
          ease: [0.25, 1, 0.5, 1],
        }}
        className="absolute left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2"
      >
        <Image
          src="/assets/hero/logo.svg"
          alt="layer1"
          width={124}
          height={124}
          className="object-contain lg:h-[66px] lg:w-[66px] xl:h-[88px] xl:w-[88px] 2xl:h-[99px] 2xl:w-[99px] 3xl:h-[124px] 3xl:w-[124px]"
          priority
        />
      </motion.div>

      {/* Image 3 */}
      <motion.div
        initial={{ y: -260, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.35, ease: "easeInOut" }}
        className="absolute z-30 mx-auto w-full -translate-x-1/2 lg:left-[85px] lg:top-[89px] lg:max-w-[850px] xl:left-[113px] xl:top-[119px] xl:max-w-[1134px] 2xl:left-[128px] 2xl:top-[134px] 2xl:max-w-[1276px] 3xl:left-[160px] 3xl:top-[168px] 3xl:max-w-[1595px]"
      >
        <Image
          src="/assets/hero/Vertical.png"
          alt="layer3"
          width={1595}
          height={254}
          className="h-auto w-full object-cover"
          priority
        />
      </motion.div>

      {/* Image 4 */}
      <motion.div
        initial={{ y: 460, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.35, ease: "easeInOut" }}
        className="absolute bottom-0 z-40"
      >
        <Image
          src="/assets/hero/home.png"
          alt="layer4"
          width={1923}
          height={954}
          className="object-cover"
          priority
        />
      </motion.div>
      <div className="absolute bottom-0 z-40 h-full w-full">
        <Image src="/assets/hero/overlay.png" alt="layer4" fill className="object-cover" priority />
      </div>

      {/* Content */}
      <motion.div
        initial={{ y: 260, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, delay: 2.45, ease: "easeOut" }}
        className="relative z-50 flex items-end pb-14 md:pb-20"
      >
        <div className="mx-auto w-full lg:max-w-[853px] xl:max-w-[1138px] 2xl:max-w-[1280px] 3xl:max-w-[1600px]">
          <div className="flex items-center justify-between lg:mt-[370px] xl:mt-[494px] 2xl:mt-[556px] 3xl:mt-[695px]">
            {/* Left text */}
            <div>
              <h2 className="font-playfair font-[400] italic leading-[1.1] text-[#FFFFFFE0] lg:text-[32px] xl:text-[42px] 2xl:text-[48px] 3xl:text-[60px]">
                Where Creativity Meets <br />
                Functional Architecture
              </h2>
            </div>

            {/* Right text + button */}
            <div className="lg:max-w-[400px] xl:max-w-[533px] 2xl:max-w-[600px] 3xl:max-w-[750px]">
              <section>
                <SectionHeader
                  description={
                    <>
                      A Bangladesh-based architecture and interior consultancy committed to
                      transforming spaces into meaningful experiences through innovative design and
                      thoughtful execution.
                    </>
                  }
                />
              </section>

              <div className="lg:mt-[21px] xl:mt-[28px] 2xl:mt-[32px] 3xl:mt-[40px]">
                <Link href="#our-services">
                  <CommonButton
                    text="Our Services"
                    hoverText="Our Services"
                    bgColor="#FCEB6A"
                    hoverBgColor="#FFFFFF"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
