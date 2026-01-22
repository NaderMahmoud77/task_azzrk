import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Task Azzrk" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

// Import components
import { InfoBar } from "~/Components/All/InfoBar";
import { NavBar } from "~/Components/All/NavBar";
import { HeroSection } from "~/Components/Sections/Hero/HeroSection";
import { TitleSections } from "~/Components/All/TitleSections";
import { DishSections } from "~/Components/Sections/Dish/DishSection";
import { MealsSection } from "~/Components/Sections/Meals/MealsSection";
import { Footer } from "~/Components/All/Footer";
import {TestimonialSection} from '~/Components/Sections/Testimonial/TestimonialSection'

// Home component
export default function Home() {
  return (
    <div className="overflow-hidden">
      <InfoBar />
      <NavBar />
      <HeroSection />
      {/* Title Sections */}
      <TitleSections subtitle="من المذاق الشرقي الأصيل إلى النكهات العالمية… في سفرة، كل طبق هو حكاية">
        <p className="text-[18px] md:text-[28px] font-bold">
          استكشف أقسام <span className="text-[#EB1400]">قائمتنا</span>
        </p>
      </TitleSections>
      <DishSections />
      {/* Title Sections */}
      <TitleSections subtitle="دلّل نفسك بأشهى الأطباق المختارة مع خصومات حصرية">
        <p className="text-[18px] md:text-[28px] font-bold">
          تجربة فاخرة بسعر أخف
        </p>
      </TitleSections>
      <MealsSection />
      {/* Title Sections */}
      <TitleSections
        subtitle="آراء عملائنا تثبت تميزنا، وكل تجربة معهم تزيدنا فخر"
        scale={true}
      >
        <p className="text-[18px] md:text-[28px] font-bold">قالوا عن سفرة </p>
      </TitleSections>
      <TestimonialSection />
      <Footer />
    </div>
  );
}
