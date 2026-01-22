import { useEffect, useState } from "react";
// data Meals Section
import { mealsData } from "../../../Data/Meals";
// css
import './meals.css'

// ===== Meals Section Component ===== //
export function MealsSection() {
  const [isDesktop, setIsDesktop] = useState(false);

  //   Handle Resize to filter meals data
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const mealsDataFiltered = mealsData.filter((meal) =>
    isDesktop ? meal.show === "labtop" : meal.show === "mobile",
  );

  // JSX Meals Section
  return (
    <>
      <section className="container mx-auto px-4  mt-8 mb-16">
        {/* == Product Cards == */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-6 justify-center items-center">
          {mealsDataFiltered.map((meal) => (
            <div key={meal.id} className="group p-4 mb-4">
              <div
                className="clip-card w-[172.13px] h-[206px] md:w-[285px] md:h-[347px]
  bg-[#F7F2E2] mx-auto group-hover:bg-[#3F9065]
  duration-500 flex justify-center items-center
  relative overflow-hidden"
              >
                {" "}
                <img
                  src={meal.image}
                  alt={meal.name}
                  className="w-[136.28px] h-[118.64px] md:w-55.5 md:h-56 object-cover group-hover:-rotate-10 duration-600"
                  loading="lazy"
                />
                {/* discount */}
                <div className="absolute top-5 left-0 bg-[#EB1400] w-[62.86px] h-6.25 md:w-[95.28px] md:h-9.5 text-white flex justify-center items-center text-[10.56px] md:text-[16px] rounded-tr-xl rounded-br-2xl rotate(0.98deg)">
                  خصم 20%
                </div>
                {/* Btn favorite and show details */}
                <div className="absolute top-5 -right-18 group-hover:right-4 flex flex-col gap-3 opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 duration-600">
                  {/* favorite */}
                  <div className="w-6 h-6 md:w-9 md:h-9 bg-white rounded-full flex justify-center items-center cursor-pointer">
                    <img
                      src="/images/meals/favorite.svg"
                      alt="icon"
                      className="w-3"
                      loading="lazy"
                    />
                  </div>
                  {/* show details */}
                  <div className="w-6 h-6 md:w-9 md:h-9 bg-white rounded-full flex justify-center items-center cursor-pointer">
                    <img
                      src="/images/meals/eye.svg"
                      alt="icon"
                      className="w-3"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
              {/* Button Add to cart */}
              <button className="w-31 h-9 md:w-42.25 md:h-12 cursor-pointer -mt-6 mx-auto rounded-[28.69px] flex items-center justify-center gap-2 bg-[#FF9924] group-hover:bg-[#EB1400] group-hover:text-white duration-600 relative z-100">
                <img
                  src="/images/meals/shopping-cart.svg"
                  alt="shopping-cart"
                  className="w-[12.62px] h-[12.62px] md:w-[16.80px] md:h-[16.80px] group-hover:invert duration-600"
                />
                <p className="text-[12px] md:text-[16px]"> أضف إلى السلة</p>
              </button>
              {/* ======= texts ======= */}
              <div className="mt-4 text-center">
                <h3 className="text-[14px] md:text-lg font-bold">
                  {meal.name}
                </h3>
                <p className="text-[#525252] my-2 text-[10px] md:text-[14px] md:leading-6">
                  {meal.description}
                </p>
                <div className="flex items-center gap-0.5 justify-center">
                  <p className="text-red-500 text-[17px] md:text-2xl leading-6 font-bold">
                    {meal.price}
                    <span className="font-normal text-sm mr-1">رس</span>
                  </p>
                  <p className="text-[#9D9D9D] line-through text-[11.69px] md:text-[16px] leading-6">
                    {meal.discount} <span>رس</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
