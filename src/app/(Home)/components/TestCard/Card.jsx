"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards, Mousewheel } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-cards";

const cardsData = [
  {
    id: 1,
    title: "Architectural Design",
    description:
      "We create timeless architectural solutions that merge creativity, function, and spatial clarity for residential and commercial projects.",
    buttonText: "Explore More",
    image: "/assets/services/service1.png",
  },
  {
    id: 2,
    title: "Interior Planning",
    description:
      "Thoughtful interior concepts designed to elevate daily life through comfort, elegance, and purposeful material selection.",
    buttonText: "View Details",
    image: "/assets/services/service2.png",
  },
  {
    id: 3,
    title: "Landscape Vision",
    description:
      "Outdoor environments crafted with harmony, sustainability, and visual balance to complement the architectural story.",
    buttonText: "See Projects",
    image: "/assets/services/service3.png",
  },
  {
    id: 4,
    title: "Urban Concepts",
    description:
      "Large-scale planning strategies focused on community, movement, and efficient use of space in rapidly evolving environments.",
    buttonText: "Learn More",
    image: "/assets/services/service4.png",
  },
  {
    id: 5,
    title: "Renovation Strategy",
    description:
      "Careful redesign and transformation of existing spaces while preserving identity and improving usability and aesthetics.",
    buttonText: "Start Now",
    image: "/assets/services/service5.png",
  },
  {
    id: 6,
    title: "Project Execution",
    description:
      "From concept to completion, we ensure each detail is aligned with design intent, timeline, and construction quality.",
    buttonText: "Contact Us",
    image: "/assets/services/service6.png",
  },
];

function Card() {
  return (
    <>
      <style jsx global>{`
        .cards-scroll-section {
          min-height: 100vh;
          background: #03121d;
          overflow: hidden;
          padding: 40px 16px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cards-scroll-wrapper {
          width: 100%;
          max-width: 1440px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .servicesSwiper {
          width: min(88vw, 1180px);
          height: min(76vh, 720px);
          overflow: visible;
        }

        .servicesSwiper .swiper-slide {
          border-radius: 24px;
          overflow: hidden;
          background: #0b1a26;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 24px 80px rgba(0, 0, 0, 0.38);
        }

        .service-card {
          width: 100%;
          height: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #0b1a26;
        }

        .service-card__content {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 40px 44px;
        }

        .service-card__tag {
          margin: 0 0 16px;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.28em;
          color: #fceb6a;
        }

        .service-card__title {
          margin: 0;
          color: #ffffff;
          font-size: clamp(32px, 4vw, 64px);
          line-height: 1.05;
          font-weight: 400;
          font-style: italic;
        }

        .service-card__desc {
          margin: 20px 0 0;
          max-width: 620px;
          color: rgba(255, 255, 255, 0.7);
          font-size: clamp(15px, 1.2vw, 18px);
          line-height: 1.8;
        }

        .service-card__btn {
          margin-top: 32px;
          width: fit-content;
          border: none;
          outline: none;
          border-radius: 999px;
          background: #fceb6a;
          color: #000000;
          padding: 14px 28px;
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition:
            transform 0.3s ease,
            background 0.3s ease;
        }

        .service-card__btn:hover {
          transform: scale(1.03);
        }

        .service-card__imageWrap {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 300px;
        }

        .service-card__image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .service-card__overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(3, 18, 29, 0.2), transparent, transparent);
        }

        @media (max-width: 991px) {
          .servicesSwiper {
            width: min(92vw, 680px);
            height: min(78vh, 760px);
          }

          .service-card {
            grid-template-columns: 1fr;
          }

          .service-card__content {
            order: 2;
            padding: 28px 22px 30px;
          }

          .service-card__imageWrap {
            order: 1;
            height: 300px;
            min-height: 300px;
          }
        }

        @media (max-width: 575px) {
          .cards-scroll-section {
            padding: 24px 12px;
          }

          .servicesSwiper {
            width: 92vw;
            height: 76vh;
          }

          .service-card__content {
            padding: 22px 18px 24px;
          }

          .service-card__tag {
            font-size: 12px;
            margin-bottom: 12px;
          }

          .service-card__desc {
            margin-top: 14px;
            line-height: 1.65;
          }

          .service-card__btn {
            margin-top: 24px;
            padding: 12px 22px;
            font-size: 14px;
          }

          .service-card__imageWrap {
            height: 240px;
            min-height: 240px;
          }
        }
      `}</style>

      <section className="cards-scroll-section">
        <div className="cards-scroll-wrapper">
          <Swiper
            effect="cards"
            grabCursor={false}
            modules={[EffectCards, Mousewheel]}
            mousewheel={{
              forceToAxis: true,
              sensitivity: 1,
              releaseOnEdges: true,
              thresholdDelta: 30,
            }}
            cardsEffect={{
              slideShadows: false,
              perSlideRotate: 1.5,
              perSlideOffset: 10,
            }}
            speed={900}
            className="servicesSwiper"
          >
            {cardsData.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="service-card">
                  <div className="service-card__content">
                    <p className="service-card__tag">Service {item.id}</p>

                    <h2 className="service-card__title">{item.title}</h2>

                    <p className="service-card__desc">{item.description}</p>

                    <button type="button" className="service-card__btn">
                      {item.buttonText}
                    </button>
                  </div>

                  <div className="service-card__imageWrap">
                    <img src={item.image} alt={item.title} className="service-card__image" />
                    <div className="service-card__overlay" />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  );
}

export default Card;
