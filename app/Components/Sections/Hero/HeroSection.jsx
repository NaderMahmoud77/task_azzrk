// Component Slider Hero Section
import { SliderHero } from "./SliderHero";

// ===== Hero Section Component ===== //
export function HeroSection() {
  return (
    <section className="relative bg-[#F7F2E2] py-10 md:py-17.75! px-4 xl:px-12">
      <div className="container mx-auto text-center">
        {/* Show in labtop */}
        <p className="text-4xl font-bold hidden md:block">
          نكهاتنا المميزة توصل لسفرتك بكل حب
        </p>
        <p className="text-xl mt-4 text-[#2F2F2F] font-thin hidden md:block">
          استمتع بأشهى الأطباق الطازجة، مُحضّرة بعناية، تجمع بين الوصفات
          التقليدية والنكهات العصرية
        </p>
        {/* Show in mobile */}
        <p className="text-[20px] leading-8 font-bold md:hidden">
          مطعمك المفضل ودع النكهات تجيك لحد عندك
        </p>
        <p className="text-[14px] mt-4 text-[#2F2F2F] font-thin md:hidden">
          استمتع بأطباق طازجة، محضّرة بعناية، تمزج بين الوصفات التقليدية والمذاق
          العصري
        </p>

        {/* Btn */}
        <button className="text-white w-30.75 h-10 md:w-42 md:h-13 flex items-center justify-evenly mx-auto font-light text-lg bg-[#EB1400] hover:bg-[#BA0000] duration-75 rounded-full mt-7 cursor-pointer">
          <span className="text-[16px] md:text-xl">اطلب الآن</span>
          <span className="w-7 h-7 md:w-10 md:h-10 bg-[#F7F2E2] rounded-full flex">
            <img
              src="/images/all/arrow-up.png"
              alt="arrow-up"
              className="w-6 h-6 md:w-8 md:h-8  object-contain mx-auto my-auto"
            />
          </span>
        </button>

        {/* Slider Hero Component */}
        <SliderHero />

        {/* Design */}
        <div className="topRight absolute top-22 right-10 hidden xl:block w-[79.48px] h-[29.42px]">
          <img src="/images/hero/hero_topRight.png" alt="hero design" />
        </div>
        <div className="topRight absolute top-13 left-3 hidden xl:block w-[310.35px] h-[226.96px]">
          <img src="/images/hero/hero_left.png" alt="hero design" />
        </div>
        <div className="topRight absolute top-18 right-0 hidden xl:block w-87.75 h-55.75">
          <img src="/images/hero/hero_right.png" alt="hero design" />
        </div>
        <div className="topRight absolute top-172 -left-55 hidden xl:block w-[310.35px] h-[226.96px]">
          <img src="/images/hero/hero_bottomLeft.png" alt="hero design" />
        </div>
      </div>
    </section>
  );
}

// swiper-button-prev
