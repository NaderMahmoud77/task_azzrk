// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
// import required modules
import { FreeMode, Navigation } from "swiper/modules";

// Dish data
import { dishes } from "../../../Data/DishData";
// Import Icons
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";

// ==== DishSections component ==== //
export function DishSections() {
  // Jsx return
  return (
    <>
      <div className="container mx-auto mt-16 mb-28 px-4 xl:px-12 relative">
        {/* Prev Button */}
        <button className="swiper-prev hidden cursor-pointer absolute -left-7.5 top-[60%] -translate-y-1/2 w-10.5 h-10.5 bg-[#EB1400] rounded-full xl:flex items-center justify-center text-white hover:bg-[#bf1000] duration-300">
          <NavigateBeforeIcon size={20} />
        </button>

        {/* Next Button */}
        <button className="swiper-next hidden cursor-pointer  absolute -right-7.5 top-[60%] -translate-y-1/2 w-10.5 h-10.5 bg-[#EB1400] rounded-full xl:flex items-center justify-center text-white hover:bg-[#bf1000] duration-300">
          <NavigateNextIcon size={20} />
        </button>

        <Swiper
          slidesPerView={1}
          spaceBetween={12}
          freeMode={true}
          modules={[FreeMode, Navigation]}
          navigation={{
            prevEl: ".swiper-prev",
            nextEl: ".swiper-next",
          }}
          className="dish-swiper"
          breakpoints={{
            0: {
              slidesPerView: 3,
              spaceBetween: 12,
            },
            620: {
              // sm
              slidesPerView: 4,
              spaceBetween: 14,
            },
            768: {
              // md
              slidesPerView: 3,
              spaceBetween: 8,
            },
            1024: {
              // lg
              slidesPerView: 4,
              spaceBetween: 5,
            },
            1280: {
              // xl
              slidesPerView: 6,
              spaceBetween: 10,
            },
          }}
        >
          {dishes.map((dish) => {
            return (
              <SwiperSlide key={dish.id}>
                <div className="h-34.25 md:w-55.75 xl:w-43.75 md:h-55 mx-auto bg-[#F7F2E2] group rounded-t-full flex flex-col items-center justify-center hover:bg-[#3F9065] hover:text-white! duration-600 cursor-pointer">
                  <img
                    src={dish.image}
                    alt={dish.title}
                    className="w-[57.96px] h-[57.96px] md:w-25.5 md:h-25.5 object-contain mb-1 md:mb-0 transition-transform duration-500 origin-top-left group-hover:-rotate-12 "
                  />
                  <p className="text-[12px] md:text-[20px] font-normal">
                    {dish.title}
                  </p>
                  <p className="text-[12px] md:text-[16px] font-normal text-[#636363] group-hover:text-white! duration-500">
                    {dish.subtitle}
                  </p>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </>
  );
}
