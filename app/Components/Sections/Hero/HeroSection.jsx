// Component Slider Hero Section
import { SliderHero } from "./SliderHero";

// ===== Hero Section Component ===== //
export function HeroSection() {
  return (
    <section className="relative bg-[#F7F2E2] py-10 md:py-17.75! px-4 lg:px-0">
      <div className="container mx-auto text-center">
        {/* Show in labtop */}
        <p className=" text-4xl font-bold hidden md:block">
          نكهاتنا المميزة توصل لسفرتك بكل حب
        </p>
        <p className="text-xl mt-4 text-[#2F2F2F] font-thin hidden md:block">
          استمتع بأشهى الأطباق الطازجة، مُحضّرة بعناية، تجمع بين الوصفات
          التقليدية والنكهات العصرية
        </p>
        {/* Show in mobile */}
        <p className=" text-[20px] leading-8 font-bold md:hidden w-85.75 mx-auto">
          مطعمك المفضل ودع النكهات تجيك لحد عندك
        </p>
        <p className=" text-[14px] mt-4 text-[#2F2F2F] font-thin md:hidden w-85.75 mx-auto">
          استمتع بأطباق طازجة، محضّرة بعناية، تمزج بين الوصفات التقليدية والمذاق
          العصري
        </p>

        {/* Btn */}
        <button className="relative text-white w-42 h-13 pr-7 font-light text-lg bg-[#EB1400] hover:bg-[#BA0000] duration-75 rounded-full mt-7 cursor-pointer">
          <span className="text-start! block text-xl">اطلب الآن</span>
          <span className="absolute top-1/2 -translate-y-1/2 left-1.5 w-10 h-10 bg-[#F7F2E2] rounded-full flex">
            <img
              src="/images/all/arrow-up.png"
              alt="arrow-up"
              className="w-8 h-8 object-contain mx-auto my-auto"
            />
          </span>
        </button>

        {/* Slider Hero Component */}
        <SliderHero />

        {/* Design */}
        <div className="topRight absolute top-22 right-5 hidden lg:block w-[79.48px] h-[29.42px]">
          <img src="/images/hero/hero_topRight.png" alt="hero design" />
        </div>
        <div className="topRight absolute top-13 -left-7 hidden lg:block w-[310.35px] h-[226.96px]">
          <img src="/images/hero/hero_left.png" alt="hero design" />
        </div>
        <div className="topRight absolute top-18 right-0 hidden lg:block w-87.75 h-55.75">
          <img src="/images/hero/hero_right.png" alt="hero design" />
        </div>
        <div className="topRight absolute top-172 -left-55 hidden lg:block w-[310.35px] h-[226.96px]">
          <img src="/images/hero/hero_bottomLeft.png" alt="hero design" />
        </div>
      </div>
    </section>
  );
}

// swiper-button-prev
