import { useState } from "react";
import "./testimonial.css";
// Import Icons
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";
// Data User
import { users } from "../../../Data/Testimonial";

// ======== Component ======== //
export function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Handle Click Button
  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % users.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? users.length - 1 : prev - 1));
  };

  // jsx Component
  return (
    <section className="testimonial-card container mx-auto px-4 xl:px-12 mt-8 mb-24 relative">
      <div className="bg-[#FF9924] rounded-[110px] md:rounded-[200px] grid grid-cols-1 lg:grid-cols-2 items-center gap-3 lg:gap-0 p-6 xl:p-10">
        {/* users */}
        <div className="avatars mx-auto">
          {users.map((user, index) => (
            <img
              key={index}
              src={user.image}
              alt={user.name}
              className={index === activeIndex ? "active" : ""}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>

        {/* Card */}
        <div className="bg-white rounded-[100px] md:rounded-[160px] xl:rounded-[200px] p-8 lg:p-14">
          <div className="flex items-center justify-between p-2">
            <img
              src="/images/testmonials/rating.png"
              alt="rating"
              className="w-[86.70px] h-[23.21px] md:w-auto md:h-auto"
            />
            <img
              src="/images/testmonials/quotes.png"
              alt="quotes"
              className="w-7.5 h-7.5 md:w-auto md:h-auto"
            />
          </div>

          <p className="text-[18px] leading-7.5 text-[#323232] my-4">
            طلبت أونلاين من سفرة، وتوقعت يتأخر أو يوصل بارد… بالعكس، وصل بدري
            وحار كأني آكل داخل المطعم. البرجر خطير، اللحم عصاري والجبنة سايحة،
            والبطاطس مقرمشة.
          </p>

          <div>
            <h4 className="text-[18px] text-[#191919]">
              {users[activeIndex].name}
            </h4>
            <span className="text-[14px] text-[#747474]">
              {users[activeIndex].role}
            </span>
          </div>
        </div>
        {/* == Design == */}
        <div className="w-[105.69px] h-[161.90px] absolute -bottom-11 left-[30.91px] lg:-bottom-7 lg:left-[80.91px]">
          <img
            src="/images/testmonials/potatoes.png"
            alt="potatoes"
            loading="lazy"
          />
        </div>
        <div className="w-[105.69px] h-[161.90px] absolute -top-9 right-0 lg:-top-5 lg:right-[15.91px] -z-1">
          <img
            src="/images/testmonials/top_right.png"
            alt="potatoes"
            loading="lazy"
          />
        </div>
      </div>

      {/* Prev Button */}
      <button
        onClick={handlePrev}
        className="cursor-pointer absolute -bottom-20 left-[40%] xl:left-0 xl:top-1/2 -translate-y-1/2  w-8.25 h-8.25 lg:w-10.5 lg:h-10.5 bg-[#3f9065] rounded-full lg:flex items-center justify-center text-white hover:bg-[#bf1000] duration-300"
      >
        <NavigateBeforeIcon size={20} />
      </button>

      {/* Next Button */}
      <button
        onClick={handleNext}
        className=" cursor-pointer absolute -bottom-20 right-[38%] md:right-[43%] xl:right-0 xl:top-1/2 -translate-y-1/2 w-8.25 h-8.25 lg:w-10.5 lg:h-10.5 bg-[#3f9065] rounded-full lg:flex items-center justify-center text-white hover:bg-[#bf1000] duration-300"
      >
        <NavigateNextIcon size={20} />
      </button>
    </section>
  );
}
