// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
// import required modules
import { EffectFade, Navigation, Autoplay } from "swiper/modules";
// styles css
import "./hero.css";


// ===== Slider Hero Component ===== //
export function SliderHero() {
  // Data for slides
  let slides = [
    {
      id: 1,
      image: "/images/hero/heroSlider_1.png",
      alt: "hero1",
    },
    {
      id: 2,
      image: "/images/hero/heroSlider_2.png",
      alt: "hero2",
    },
    {
      id: 3,
      image: "/images/hero/heroSlider_3.png",
      alt: "hero3",
    },
  ];

  return (
    <>
      {/* Slider */}
      <div className="mt-7 xl:px-12">
        <Swiper
          spaceBetween={30}
          effect={"fade"}
          navigation={true}
          autoplay={{ delay: 1500, pauseOnMouseEnter: true }}
          loop
          modules={[EffectFade, Navigation, Autoplay]}
          className="custom-swiper w-full h-39.5 md:h-70.5 lg:h-121.5 rounded-[500px] outline-[#FF9924] outline-2 border-3 lg:border-8 border-black"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <img
                src={slide.image}
                alt={slide.alt}
                className="w-full h-full object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
