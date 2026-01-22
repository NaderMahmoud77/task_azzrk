import { useState } from "react";
import "./testimonial.css";
// Import Icons
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";

export function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const users = [
    {
      name: "فهد سالم",
      role: "مدير فني",
      image: "/images/testmonials/testmonial_1.png",
    },
    {
      name: "سارة أحمد",
      role: "مصممة",
      image: "/images/testmonials/testmonial_2.png",
    },
    {
      name: "محمد علي",
      role: "مطور",
      image: "/images/testmonials/testmonial_3.png",
    },
    {
      name: "فهد سالم",
      role: "مدير فني",
      image: "/images/testmonials/testmonial_4.png",
    },
    {
      name: "سارة أحمد",
      role: "مصممة",
      image: "/images/testmonials/testmonial_5.png",
    },
    {
      name: "محمد علي",
      role: "مطور",
      image: "/images/testmonials/testmonial_6.png",
    },
  ];



  return (
    <section className="testimonial-card container mx-auto px-4 mt-8 mb-16 relative">
      <div className="bg-[#FF9924] rounded-[110px] md:rounded-[200px] grid grid-cols-1 xl:grid-cols-2 items-center gap-3 lg:gap-0 p-6 xl:p-10">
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
        {/* Card */}
        <div className="bg-white rounded-[100px] md:rounded-[160px] xl:rounded-[200px] p-14">
          <div className="flex items-center justify-between p-2">
            <img
              src="/images/testmonials/rating.png"
              alt="rating"
              className="w-[86.70px] h-[23.21px] md:w-auto md:w-auto"
            />
            <img
              src="/images/testmonials/quotes.png"
              alt="quotes"
              className="w-[30px] h-[30px] md:w-auto md:w-auto"
            />
          </div>

          <p className="text-[18px] leading-[30px] text-[#323232] my-4">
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
        <div className="w-[105.69px] h-[161.90px] absolute -bottom-7 left-[80.91px]">
          <img
            src="/images/testmonials/potatoes.png"
            alt="potatoes"
            loading="lazy"
          />
        </div>
        <div className="w-[105.69px] h-[161.90px] absolute -top-5 right-[15.91px] -z-1">
          <img
            src="/images/testmonials/top_right.png"
            alt="potatoes"
            loading="lazy"
          />
        </div>
      </div>

      {/* Style  */}
       {/* Prev Button */}
        <button className=" hidden cursor-pointer absolute -left-10 top-1/2 -translate-y-1/2 z-20 w-10.5 h-10.5 bg-[#3f9065] rounded-full lg:flex items-center justify-center text-white hover:bg-[#bf1000] duration-300">
          <NavigateBeforeIcon size={20} />
        </button>

        {/* Next Button */}
        <button className=" hidden cursor-pointer  absolute -right-10 top-1/2 -translate-y-1/2 z-20 w-10.5 h-10.5 bg-[#3f9065] rounded-full lg:flex items-center justify-center text-white hover:bg-[#bf1000] duration-300">
          <NavigateNextIcon size={20} />
        </button>
    </section>
  );
}
