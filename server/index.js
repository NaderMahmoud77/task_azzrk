import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@react-router/node";
import { ServerRouter, UNSAFE_withComponentProps, Outlet, UNSAFE_withErrorBoundaryProps, isRouteErrorResponse, Meta, Links, ScrollRestoration, Scripts } from "react-router";
import { isbot } from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { SiSnapchat, SiWhatsapp, SiInstagram } from "react-icons/si";
import { FaFacebookF, FaTwitter } from "react-icons/fa";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import MenuIcon from "@mui/icons-material/Menu";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Navigation, Autoplay, FreeMode } from "swiper/modules";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";
import { useState, useEffect } from "react";
import RememberMeIcon from "@mui/icons-material/RememberMe";
import CallIcon from "@mui/icons-material/Call";
import EmailIcon from "@mui/icons-material/Email";
import Divider from "@mui/material/Divider";
const streamTimeout = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, routerContext, loadContext) {
  if (request.method.toUpperCase() === "HEAD") {
    return new Response(null, {
      status: responseStatusCode,
      headers: responseHeaders
    });
  }
  return new Promise((resolve, reject) => {
    let shellRendered = false;
    let userAgent = request.headers.get("user-agent");
    let readyOption = userAgent && isbot(userAgent) || routerContext.isSpaMode ? "onAllReady" : "onShellReady";
    let timeoutId = setTimeout(
      () => abort(),
      streamTimeout + 1e3
    );
    const { pipe, abort } = renderToPipeableStream(
      /* @__PURE__ */ jsx(ServerRouter, { context: routerContext, url: request.url }),
      {
        [readyOption]() {
          shellRendered = true;
          const body = new PassThrough({
            final(callback) {
              clearTimeout(timeoutId);
              timeoutId = void 0;
              callback();
            }
          });
          const stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html");
          pipe(body);
          resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode
            })
          );
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500;
          if (shellRendered) {
            console.error(error);
          }
        }
      }
    );
  });
}
const entryServer = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: handleRequest,
  streamTimeout
}, Symbol.toStringTag, { value: "Module" }));
const links = () => [{
  rel: "preconnect",
  href: "https://fonts.googleapis.com"
}, {
  rel: "preconnect",
  href: "https://fonts.gstatic.com",
  crossOrigin: "anonymous"
}, {
  rel: "stylesheet",
  href: "https://fonts.googleapis.com/css2?family=Almarai:wght@400;700&display=swap"
}];
function Layout({
  children
}) {
  return /* @__PURE__ */ jsxs("html", {
    lang: "ar",
    dir: "rtl",
    children: [/* @__PURE__ */ jsxs("head", {
      children: [/* @__PURE__ */ jsx("meta", {
        charSet: "utf-8"
      }), /* @__PURE__ */ jsx("meta", {
        name: "viewport",
        content: "width=device-width, initial-scale=1"
      }), /* @__PURE__ */ jsx(Meta, {}), /* @__PURE__ */ jsx(Links, {})]
    }), /* @__PURE__ */ jsxs("body", {
      children: [children, /* @__PURE__ */ jsx(ScrollRestoration, {}), /* @__PURE__ */ jsx(Scripts, {})]
    })]
  });
}
const root = UNSAFE_withComponentProps(function App() {
  return /* @__PURE__ */ jsx(Outlet, {});
});
const ErrorBoundary = UNSAFE_withErrorBoundaryProps(function ErrorBoundary2({
  error
}) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack;
  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details = error.status === 404 ? "The requested page could not be found." : error.statusText || details;
  }
  return /* @__PURE__ */ jsxs("main", {
    className: "pt-16 p-4 container mx-auto",
    children: [/* @__PURE__ */ jsx("h1", {
      children: message
    }), /* @__PURE__ */ jsx("p", {
      children: details
    }), stack]
  });
});
const route0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ErrorBoundary,
  Layout,
  default: root,
  links
}, Symbol.toStringTag, { value: "Module" }));
function InfoBar() {
  let contactIcons = [
    { icon: /* @__PURE__ */ jsx(SiSnapchat, { size: 12 }) },
    { icon: /* @__PURE__ */ jsx(SiWhatsapp, { size: 12 }) },
    { icon: /* @__PURE__ */ jsx(SiInstagram, { size: 12 }) },
    { icon: /* @__PURE__ */ jsx(FaFacebookF, { size: 12 }) }
  ];
  return /* @__PURE__ */ jsx("div", { className: "bg-[#072F25] text-white p-2", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto flex justify-center lg:justify-between items-center", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex justify-between gap-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsx("img", { src: "/images/all/infoNav/location.png", alt: "" }),
        /* @__PURE__ */ jsx("span", { className: "text-[12px]", children: "السعودية, الرياض" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "border border-[#B9B9B9] h-4" }),
      /* @__PURE__ */ jsxs("div", { className: "lg:flex items-center gap-1.5  hidden", children: [
        /* @__PURE__ */ jsx("img", { src: "/images/all/infoNav/email.png", alt: "" }),
        /* @__PURE__ */ jsx("span", { className: "text-[12px]", children: "info@sofrah.com" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "border border-[#B9B9B9] h-4 hidden lg:block" }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsx("img", { src: "/images/all/infoNav/time.png", alt: "" }),
        /* @__PURE__ */ jsx("span", { className: "text-[12px]", children: "مفتوح في مواقيت العمل: 9 صباحا الي 10 مساء" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: " hidden lg:flex justify-between items-center gap-3.5", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsx("img", { src: "/images/all/infoNav/call.png", alt: "" }),
        /* @__PURE__ */ jsx("span", { dir: "ltr", className: "text-[12px]", children: "+966 50 123 4567" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "border border-[#B9B9B9] h-4" }),
      /* @__PURE__ */ jsx("div", { className: "flex items-center gap-1.5", children: contactIcons.map((iconObj, index) => /* @__PURE__ */ jsx(
        "div",
        {
          className: "relative cursor-pointer border w-5.25 h-5.25 rounded-full flex justify-center items-center",
          children: /* @__PURE__ */ jsx("span", { className: "absolute left-1/2 top-1/2 transform -translate-1/2", children: iconObj.icon })
        },
        index
      )) })
    ] })
  ] }) });
}
function NavBar() {
  let navLinks = [
    { title: "الأطباق الرئيسية" },
    { title: "قائمة الطعام" },
    { title: "العروض والخصومات" },
    { title: "المدونة" }
  ];
  let navIcons = [
    { icon: "/images/all/uil_search.svg", alt: "icon search" },
    { icon: "/images/all/favorite.svg", alt: "icon favorite" },
    { icon: "/images/all/shopping-cart.svg", alt: "icon cart" },
    { icon: "/images/all/user.svg", alt: "icon user" }
  ];
  return /* @__PURE__ */ jsx("nav", { className: "bg-white", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-4 lg:px-0 py-2 flex justify-between items-center", children: [
    /* @__PURE__ */ jsx("div", { className: "logo w-[98.41px] h-[49px lg:w-[153.44px] lg:h-[76.39px] cursor-pointer", children: /* @__PURE__ */ jsx("img", { src: "/images/all/logo.png", alt: "" }) }),
    /* @__PURE__ */ jsxs("ul", { className: "hidden lg:flex items-center gap-8", children: [
      /* @__PURE__ */ jsxs("li", { children: [
        /* @__PURE__ */ jsx("span", { className: "font-bold text-[16px] text-[#072F25] cursor-pointer", children: "الرئيسية" }),
        /* @__PURE__ */ jsx(KeyboardArrowDownIcon, { sx: { fontSize: 20 }, color: "#072F25" })
      ] }),
      navLinks.map((link, index) => /* @__PURE__ */ jsx("li", { className: "cursor-pointer", children: /* @__PURE__ */ jsx("span", { className: "text-[16px]", children: link.title }) }, index))
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex gap-2 items-center", children: [
      /* @__PURE__ */ jsx("div", { className: "flex items-center gap-3", children: navIcons.map((iconObj, index) => /* @__PURE__ */ jsx(
        "div",
        {
          className: `
        w-9 h-9 cursor-pointer border rounded-full flex justify-center items-center border-[#C8C8C8]
        ${iconObj.alt === "icon favorite" ? "hidden sm:flex" : ""} 
      `,
          children: /* @__PURE__ */ jsx("img", { src: iconObj.icon, alt: iconObj.alt })
        },
        index
      )) }),
      /* @__PURE__ */ jsx("div", { className: "lg:hidden", children: /* @__PURE__ */ jsx(MenuIcon, { sx: { fontSize: 32 } }) })
    ] })
  ] }) });
}
function SliderHero() {
  let slides = [
    {
      id: 1,
      image: "/images/hero/heroSlider_1.png",
      alt: "hero1"
    },
    {
      id: 2,
      image: "/images/hero/heroSlider_2.png",
      alt: "hero2"
    },
    {
      id: 3,
      image: "/images/hero/heroSlider_3.png",
      alt: "hero3"
    }
  ];
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("div", { className: "mt-7", children: /* @__PURE__ */ jsx(
    Swiper,
    {
      spaceBetween: 30,
      effect: "fade",
      navigation: true,
      autoplay: { delay: 1500, disableOnInteraction: false },
      loop: true,
      modules: [EffectFade, Navigation, Autoplay],
      className: "custom-swiper w-full h-39.5 md:h-121.5 rounded-[500px] outline-[#FF9924] outline-2 border-3 lg:border-8 border-black",
      children: slides.map((slide) => /* @__PURE__ */ jsx(SwiperSlide, { children: /* @__PURE__ */ jsx(
        "img",
        {
          src: slide.image,
          alt: slide.alt,
          className: "w-full h-full object-cover"
        }
      ) }, slide.id))
    }
  ) }) });
}
function HeroSection() {
  return /* @__PURE__ */ jsx("section", { className: "relative bg-[#F7F2E2] py-10 md:py-17.75! px-4 lg:px-0", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto text-center", children: [
    /* @__PURE__ */ jsx("p", { className: " text-4xl font-bold hidden md:block", children: "نكهاتنا المميزة توصل لسفرتك بكل حب" }),
    /* @__PURE__ */ jsx("p", { className: "text-xl mt-4 text-[#2F2F2F] font-thin hidden md:block", children: "استمتع بأشهى الأطباق الطازجة، مُحضّرة بعناية، تجمع بين الوصفات التقليدية والنكهات العصرية" }),
    /* @__PURE__ */ jsx("p", { className: " text-[20px] leading-8 font-bold md:hidden w-85.75 mx-auto", children: "مطعمك المفضل ودع النكهات تجيك لحد عندك" }),
    /* @__PURE__ */ jsx("p", { className: " text-[14px] mt-4 text-[#2F2F2F] font-thin md:hidden w-85.75 mx-auto", children: "استمتع بأطباق طازجة، محضّرة بعناية، تمزج بين الوصفات التقليدية والمذاق العصري" }),
    /* @__PURE__ */ jsxs("button", { className: "relative text-white w-42 h-13 pr-7 font-light text-lg bg-[#EB1400] hover:bg-[#BA0000] duration-75 rounded-full mt-7 cursor-pointer", children: [
      /* @__PURE__ */ jsx("span", { className: "text-start! block text-xl", children: "اطلب الآن" }),
      /* @__PURE__ */ jsx("span", { className: "absolute top-1/2 -translate-y-1/2 left-1.5 w-10 h-10 bg-[#F7F2E2] rounded-full flex", children: /* @__PURE__ */ jsx(
        "img",
        {
          src: "/images/all/arrow-up.png",
          alt: "arrow-up",
          className: "w-8 h-8 object-contain mx-auto my-auto"
        }
      ) })
    ] }),
    /* @__PURE__ */ jsx(SliderHero, {}),
    /* @__PURE__ */ jsx("div", { className: "topRight absolute top-22 right-5 hidden lg:block w-[79.48px] h-[29.42px]", children: /* @__PURE__ */ jsx("img", { src: "/images/hero/hero_topRight.png", alt: "hero design" }) }),
    /* @__PURE__ */ jsx("div", { className: "topRight absolute top-13 -left-7 hidden lg:block w-[310.35px] h-[226.96px]", children: /* @__PURE__ */ jsx("img", { src: "/images/hero/hero_left.png", alt: "hero design" }) }),
    /* @__PURE__ */ jsx("div", { className: "topRight absolute top-18 right-0 hidden lg:block w-87.75 h-55.75", children: /* @__PURE__ */ jsx("img", { src: "/images/hero/hero_right.png", alt: "hero design" }) }),
    /* @__PURE__ */ jsx("div", { className: "topRight absolute top-172 -left-55 hidden lg:block w-[310.35px] h-[226.96px]", children: /* @__PURE__ */ jsx("img", { src: "/images/hero/hero_bottomLeft.png", alt: "hero design" }) })
  ] }) });
}
function TitleSections({ children, subtitle, scale }) {
  return /* @__PURE__ */ jsxs("div", { className: "px-4 text-center mt-16", children: [
    children,
    /* @__PURE__ */ jsx("p", { className: "text-[14px] md:text-[18px] my-3 text-[#2F2F2F] font-light", children: subtitle }),
    /* @__PURE__ */ jsx(
      "img",
      {
        src: "/images/all/separator.svg",
        alt: "line",
        className: "w-59 h-[11.698px] md:w-84.75 md:h-4.25 mx-auto",
        style: scale ? { transform: "scale(0.9)" } : {}
      }
    )
  ] });
}
let dishes = [
  {
    id: 1,
    title: "لحوم",
    subtitle: "23 وجبة متاحة",
    image: "/images/dishs/dish_1.png"
  },
  {
    id: 2,
    title: "برجر",
    subtitle: "23 وجبة متاحة",
    image: "/images/dishs/dish_2.png"
  },
  {
    id: 3,
    title: "بيتزا",
    subtitle: "23 نوع متاح",
    image: "/images/dishs/dish_3.png"
  },
  {
    id: 4,
    title: "فراخ كرسبى",
    subtitle: "23 وجبة متاحة",
    image: "/images/dishs/dish_4.png"
  },
  {
    id: 5,
    title: "المقبلات",
    subtitle: "23 وجبة متاحة",
    image: "/images/dishs/dish_5.png"
  },
  {
    id: 6,
    title: "فطائر",
    subtitle: "23 وجبة متاحة",
    image: "/images/dishs/dish_6.png"
  },
  {
    id: 7,
    title: "لحوم",
    subtitle: "23 وجبة متاحة",
    image: "/images/dishs/dish_1.png"
  },
  {
    id: 8,
    title: "برجر",
    subtitle: "23 وجبة متاحة",
    image: "/images/dishs/dish_2.png"
  },
  {
    id: 9,
    title: "بيتزا",
    subtitle: "23 نوع متاح",
    image: "/images/dishs/dish_3.png"
  },
  {
    id: 10,
    title: "فراخ كرسبى",
    subtitle: "23 وجبة متاحة",
    image: "/images/dishs/dish_4.png"
  },
  {
    id: 11,
    title: "المقبلات",
    subtitle: "23 وجبة متاحة",
    image: "/images/dishs/dish_5.png"
  },
  {
    id: 12,
    title: "فطائر",
    subtitle: "23 وجبة متاحة",
    image: "/images/dishs/dish_6.png"
  }
];
function DishSections() {
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto mt-16 mb-28 px-4 relative", children: [
    /* @__PURE__ */ jsx("button", { className: "swiper-prev hidden cursor-pointer absolute -left-7.5 top-1/2 -translate-y-1/2 z-20 w-10.5 h-10.5 bg-[#EB1400] rounded-full lg:flex items-center justify-center text-white hover:bg-[#bf1000] duration-300", children: /* @__PURE__ */ jsx(NavigateBeforeIcon, { size: 20 }) }),
    /* @__PURE__ */ jsx("button", { className: "swiper-next hidden cursor-pointer  absolute -right-10 top-1/2 -translate-y-1/2 z-20 w-10.5 h-10.5 bg-[#EB1400] rounded-full lg:flex items-center justify-center text-white hover:bg-[#bf1000] duration-300", children: /* @__PURE__ */ jsx(NavigateNextIcon, { size: 20 }) }),
    /* @__PURE__ */ jsx(
      Swiper,
      {
        slidesPerView: 1,
        spaceBetween: 12,
        freeMode: true,
        modules: [FreeMode, Navigation],
        navigation: {
          prevEl: ".swiper-prev",
          nextEl: ".swiper-next"
        },
        className: "dish-swiper",
        breakpoints: {
          0: {
            slidesPerView: 3,
            spaceBetween: 12
          },
          620: {
            // md
            slidesPerView: 4,
            spaceBetween: 14
          },
          768: {
            // md
            slidesPerView: 3,
            spaceBetween: 8
          },
          1024: {
            // lg
            slidesPerView: 4,
            spaceBetween: 5
          },
          1280: {
            // xl
            slidesPerView: 6,
            spaceBetween: 18
          }
        },
        children: dishes.map((dish) => {
          return /* @__PURE__ */ jsx(SwiperSlide, { children: /* @__PURE__ */ jsxs("div", { className: "w-30 h-34.25 md:w-45.75 md:h-55 bg-[#F7F2E2] group rounded-t-full flex flex-col items-center justify-center hover:bg-[#3F9065] hover:text-white! duration-600 cursor-pointer", children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: dish.image,
                alt: dish.title,
                className: "w-[57.96px] h-[57.96px] md:w-25.5 md:h-25.5 object-contain mb-1 md:mb-0 transition-transform duration-500 origin-top-left group-hover:-rotate-12 "
              }
            ),
            /* @__PURE__ */ jsx("p", { className: "text-[12px] md:text-[20px] font-normal", children: dish.title }),
            /* @__PURE__ */ jsx("p", { className: "text-[12px] md:text-[16px] font-normal text-[#636363] group-hover:text-white! duration-500", children: dish.subtitle })
          ] }) }, dish.id);
        })
      }
    )
  ] }) });
}
let mealsData = [
  {
    id: 1,
    name: "كلوب ساندوتش تركي",
    description: "كلوب ساندوتش كبيرة، طبقات من البيض، التركي، الخضار الطازجة والجبن بخبز محمص",
    price: "16",
    discount: "24",
    image: "/images/meals/meal_1.png",
    show: "labtop"
  },
  {
    id: 2,
    name: "ساندويتش ستيك فيليه",
    description: "ساندوتش فيليه ستيك طري، مشوي بعناية مع خضار طازجة وصوص مميز",
    price: "16",
    discount: "24",
    image: "/images/meals/meal_2.png",
    show: "labtop"
  },
  {
    id: 3,
    name: "ساندوتش فيلي ستيك",
    description: "ساندوتش فيليه لحم بقري طري مع بصل، فلفل وصوص جبنة لذيذ.",
    price: "16",
    discount: "24",
    image: "/images/meals/meal_3.png",
    show: "labtop"
  },
  {
    id: 4,
    name: "ساندوتش تركي مدخن",
    description: "شرائح تركي مدخن مع مخلل وصوص خاص داخل خبز تست محمص شهي",
    price: "16",
    discount: "24",
    image: "/images/meals/meal_4.png",
    show: "labtop"
  },
  {
    id: 7,
    name: "برجر سفرة الكلاسيكي",
    description: "برجر لحم بقري طازج، مشوي على الفحم ليحافظ على عصارة ونكهة لا تُقاوم",
    price: "16",
    discount: "24",
    image: "/images/meals/burger.svg",
    show: "mobile"
  },
  {
    id: 8,
    name: "برجر سفرة الكلاسيكي",
    description: "برجر لحم بقري طازج، مشوي على الفحم ليحافظ على عصارة ونكهة لا تُقاوم",
    price: "16",
    discount: "24",
    image: "/images/meals/burger.svg",
    show: "mobile"
  }
];
function MealsSection() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const mealsDataFiltered = mealsData.filter(
    (meal) => isDesktop ? meal.show === "labtop" : meal.show === "mobile"
  );
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("section", { className: "container mx-auto px-4  mt-8 mb-16", children: /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-6 justify-center items-center", children: mealsDataFiltered.map((meal) => /* @__PURE__ */ jsxs("div", { className: "group p-4 mb-4", children: [
    /* @__PURE__ */ jsxs(
      "div",
      {
        className: "clip-card w-[172.13px] h-[206px] md:w-[285px] md:h-[347px]\r\n  bg-[#F7F2E2] mx-auto group-hover:bg-[#3F9065]\r\n  duration-500 flex justify-center items-center\r\n  relative overflow-hidden",
        children: [
          " ",
          /* @__PURE__ */ jsx(
            "img",
            {
              src: meal.image,
              alt: meal.name,
              className: "w-[136.28px] h-[118.64px] md:w-55.5 md:h-56 object-cover group-hover:-rotate-10 duration-600",
              loading: "lazy"
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "absolute top-5 left-0 bg-[#EB1400] w-[62.86px] h-6.25 md:w-[95.28px] md:h-9.5 text-white flex justify-center items-center text-[10.56px] md:text-[16px] rounded-tr-xl rounded-br-2xl rotate(0.98deg)", children: "خصم 20%" }),
          /* @__PURE__ */ jsxs("div", { className: "absolute top-5 -right-18 group-hover:right-4 flex flex-col gap-3 opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 duration-600", children: [
            /* @__PURE__ */ jsx("div", { className: "w-6 h-6 md:w-9 md:h-9 bg-white rounded-full flex justify-center items-center cursor-pointer", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: "/images/meals/favorite.svg",
                alt: "icon",
                className: "w-3",
                loading: "lazy"
              }
            ) }),
            /* @__PURE__ */ jsx("div", { className: "w-6 h-6 md:w-9 md:h-9 bg-white rounded-full flex justify-center items-center cursor-pointer", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: "/images/meals/eye.svg",
                alt: "icon",
                className: "w-3",
                loading: "lazy"
              }
            ) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("button", { className: "w-31 h-9 md:w-42.25 md:h-12 cursor-pointer -mt-6 mx-auto rounded-[28.69px] flex items-center justify-center gap-2 bg-[#FF9924] group-hover:bg-[#EB1400] group-hover:text-white duration-600 relative z-100", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          src: "/images/meals/shopping-cart.svg",
          alt: "shopping-cart",
          className: "w-[12.62px] h-[12.62px] md:w-[16.80px] md:h-[16.80px] group-hover:invert duration-600"
        }
      ),
      /* @__PURE__ */ jsx("p", { className: "text-[12px] md:text-[16px]", children: " أضف إلى السلة" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mt-4 text-center", children: [
      /* @__PURE__ */ jsx("h3", { className: "text-[14px] md:text-lg font-bold", children: meal.name }),
      /* @__PURE__ */ jsx("p", { className: "text-[#525252] my-2 text-[10px] md:text-[14px] md:leading-6", children: meal.description }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-0.5 justify-center", children: [
        /* @__PURE__ */ jsxs("p", { className: "text-red-500 text-[17px] md:text-2xl leading-6 font-bold", children: [
          meal.price,
          /* @__PURE__ */ jsx("span", { className: "font-normal text-sm mr-1", children: "رس" })
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "text-[#9D9D9D] line-through text-[11.69px] md:text-[16px] leading-6", children: [
          meal.discount,
          " ",
          /* @__PURE__ */ jsx("span", { children: "رس" })
        ] })
      ] })
    ] })
  ] }, meal.id)) }) }) });
}
function Footer() {
  let linkContact = [
    {
      icon: /* @__PURE__ */ jsx(RememberMeIcon, { className: "inline-block ml-1 text-[#FF9924] w-4.5 h-4.5" }),
      text: "009612345678932",
      href: "tel:+009612345678932"
    },
    {
      icon: /* @__PURE__ */ jsx(CallIcon, { className: "inline-block ml-1 text-[#FF9924] w-4.5 h-4.5" }),
      text: "009612345678932",
      href: "tel:+009612345678932"
    },
    {
      icon: /* @__PURE__ */ jsx(EmailIcon, { className: "inline-block ml-1 text-[#FF9924] w-4.5 h-4.5" }),
      text: "https://salla.sa",
      href: "mailto:https://salla.sa"
    }
  ];
  let linkImportant = [
    { text: "حسابي", href: "#" },
    { text: "سياسة الخصوصية", href: "#" },
    { text: "الشحن والاسترجاع", href: "#" },
    { text: "الشروط والأحكام", href: "#" },
    { text: "الدعم الفني", href: "#" }
  ];
  let linkFlowing = [
    { icon: /* @__PURE__ */ jsx(SiInstagram, { className: "w-5 h-5" }), href: "#" },
    { icon: /* @__PURE__ */ jsx(FaTwitter, { className: "w-5 h-5" }), href: "#" },
    { icon: /* @__PURE__ */ jsx(SiSnapchat, { className: "w-5 h-5" }), href: "#" },
    { icon: /* @__PURE__ */ jsx(FaFacebookF, { className: "w-5 h-5" }), href: "#" }
  ];
  return /* @__PURE__ */ jsxs("footer", { className: "bg-[#072F25] text-white px-4 md:pt-16 relative overflow-hidden ", children: [
    /* @__PURE__ */ jsxs("div", { className: "container mx-auto pa-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-3 gap-3 items-center mt-3 md:mt-0", children: [
        /* @__PURE__ */ jsx(Divider, { sx: { borderColor: "#A1A1A1" } }),
        /* @__PURE__ */ jsx(
          "img",
          {
            src: "/images/all/logo_footer.png",
            alt: "logo",
            className: "w-[206.88px] h-25.75 object-contain mx-auto"
          }
        ),
        /* @__PURE__ */ jsx(Divider, { sx: { borderColor: "#A1A1A1" } })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-6 place-items-center md:place-items-start text-center md:text-start py-10 px-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "text-xl mb-4", children: "حسابي" }),
          /* @__PURE__ */ jsxs("ul", { className: "flex flex-col gap-3", children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              "a",
              {
                href: "#",
                className: "hover:underline duration-200 font-light text-[16px] opacity-80",
                children: "حسابي"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              "a",
              {
                href: "#",
                className: "hover:underline duration-200 text-[#FF9924]  font-light text-[16px]",
                children: "طلباتي"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              "a",
              {
                href: "#",
                className: "hover:underline duration-200 font-light text-[16px]  opacity-80",
                children: "سله المشتربات"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              "a",
              {
                href: "#",
                className: "hover:underline duration-200 font-light text-[16px]  opacity-80",
                children: "المفضلة"
              }
            ) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "text-xl mb-4", children: "روابط مهمة" }),
          /* @__PURE__ */ jsx("ul", { className: "flex flex-col gap-3", children: linkImportant.map((item, index) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
            "a",
            {
              href: item.href,
              className: "hover:underline duration-200 font-light text-[16px] opacity-80",
              children: item.text
            }
          ) }, index)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "text-lg font-bold mb-4", children: "تواصل معنا" }),
          /* @__PURE__ */ jsx("ul", { className: "flex flex-col gap-3", children: linkContact.map((item, index) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
            "a",
            {
              href: item.href,
              className: "hover:underline duration-200 font-light text-[16px] opacity-80 flex items-center",
              children: [
                item.icon,
                item.text
              ]
            }
          ) }, index)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "text-lg font-bold mb-4", children: "تابعنا على" }),
          /* @__PURE__ */ jsx("ul", { className: "flex items-center gap-3", children: linkFlowing.map((item, index) => /* @__PURE__ */ jsx(
            "li",
            {
              className: "w-9 h-9 border-[0.5px] border-[#3F9065] rounded-lg flex justify-center items-center  hover:bg-[#FF9924] duration-200",
              children: /* @__PURE__ */ jsx("a", { href: item.href, className: "w-[21.16px] h-[21.16px]", children: item.icon })
            },
            index
          )) })
        ] })
      ] }),
      /* @__PURE__ */ jsx(Divider, { sx: { borderColor: "#A1A1A1" } }),
      /* @__PURE__ */ jsxs("div", { className: "flex justify-center md:justify-between items-center flex-wrap py-4 gap-5 ", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("img", { src: "/images/footer/vat.png", alt: "vat", className: "w-[19.65px] h-[26.21px] object-contain", loading: "lazy" }),
          /* @__PURE__ */ jsx("p", { className: "text-[14px] font-light opacity-80", children: "الرقم الضريبي : 546987552" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "hidden md:block text-[14px] font-light opacity-80", children: "جميع الحقوق محفوظة" }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("img", { src: "/images/footer/visa.svg", alt: "visa", className: "w-[57.79px] h-[27.99px] object-contain", loading: "lazy" }),
          /* @__PURE__ */ jsx("img", { src: "/images/footer/master.svg", alt: "master", className: "w-[57.79px] h-[27.99px] object-contain", loading: "lazy" }),
          /* @__PURE__ */ jsx("img", { src: "/images/footer/paypal.svg", alt: "paypal", className: "w-[57.79px] h-[27.99px] object-contain", loading: "lazy" }),
          /* @__PURE__ */ jsx("img", { src: "/images/footer/mada.svg", alt: "mada", className: "w-[57.79px] h-[27.99px] object-contain", loading: "lazy" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "absolute -top-45.5 left-1/2 -translate-x-1/2 w-64.75 h-64.75 hidden md:block", children: /* @__PURE__ */ jsx("img", { src: "/images/footer/footer_top.png", alt: "footer_img", loading: "lazy" }) }),
    /* @__PURE__ */ jsx("div", { className: "w-[119.95px] h-[53.79px] absolute -top-8 -right-4 md:top-4.5 md:right-0", children: /* @__PURE__ */ jsx("img", { src: "/images/footer/footer_right.png", alt: "footer_img", loading: "lazy" }) }),
    /* @__PURE__ */ jsx("div", { className: "w-[64.80px] h-[62.52px] md:w-[119.95px] md:h-[53.79px] absolute bottom-[150.44px] left-0 md:top-[350.44px] md:left-[-31.67px]", children: /* @__PURE__ */ jsx("img", { src: "/images/footer/footer_left.png", alt: "footer_img", loading: "lazy" }) })
  ] });
}
function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const users = [
    {
      name: "فهد سالم",
      role: "مدير فني",
      image: "/images/testmonials/testmonial_1.png"
    },
    {
      name: "سارة أحمد",
      role: "مصممة",
      image: "/images/testmonials/testmonial_2.png"
    },
    {
      name: "محمد علي",
      role: "مطور",
      image: "/images/testmonials/testmonial_3.png"
    },
    {
      name: "فهد سالم",
      role: "مدير فني",
      image: "/images/testmonials/testmonial_4.png"
    },
    {
      name: "سارة أحمد",
      role: "مصممة",
      image: "/images/testmonials/testmonial_5.png"
    },
    {
      name: "محمد علي",
      role: "مطور",
      image: "/images/testmonials/testmonial_6.png"
    }
  ];
  return /* @__PURE__ */ jsxs("section", { className: "testimonial-card container mx-auto px-4 mt-8 mb-16 relative", children: [
    /* @__PURE__ */ jsxs("div", { className: "bg-[#FF9924] rounded-[110px] md:rounded-[200px] grid grid-cols-1 xl:grid-cols-2 items-center gap-3 lg:gap-0 p-6 xl:p-10", children: [
      /* @__PURE__ */ jsx("div", { className: "avatars mx-auto", children: users.map((user, index) => /* @__PURE__ */ jsx(
        "img",
        {
          src: user.image,
          alt: user.name,
          className: index === activeIndex ? "active" : "",
          onClick: () => setActiveIndex(index)
        },
        index
      )) }),
      /* @__PURE__ */ jsxs("div", { className: "bg-white rounded-[100px] md:rounded-[160px] xl:rounded-[200px] p-14", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between p-2", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: "/images/testmonials/rating.png",
              alt: "rating",
              className: "w-[86.70px] h-[23.21px] md:w-auto md:w-auto"
            }
          ),
          /* @__PURE__ */ jsx(
            "img",
            {
              src: "/images/testmonials/quotes.png",
              alt: "quotes",
              className: "w-[30px] h-[30px] md:w-auto md:w-auto"
            }
          )
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-[18px] leading-[30px] text-[#323232] my-4", children: "طلبت أونلاين من سفرة، وتوقعت يتأخر أو يوصل بارد… بالعكس، وصل بدري وحار كأني آكل داخل المطعم. البرجر خطير، اللحم عصاري والجبنة سايحة، والبطاطس مقرمشة." }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { className: "text-[18px] text-[#191919]", children: users[activeIndex].name }),
          /* @__PURE__ */ jsx("span", { className: "text-[14px] text-[#747474]", children: users[activeIndex].role })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "w-[105.69px] h-[161.90px] absolute -bottom-7 left-[80.91px]", children: /* @__PURE__ */ jsx(
        "img",
        {
          src: "/images/testmonials/potatoes.png",
          alt: "potatoes",
          loading: "lazy"
        }
      ) }),
      /* @__PURE__ */ jsx("div", { className: "w-[105.69px] h-[161.90px] absolute -top-5 right-[15.91px] -z-1", children: /* @__PURE__ */ jsx(
        "img",
        {
          src: "/images/testmonials/top_right.png",
          alt: "potatoes",
          loading: "lazy"
        }
      ) })
    ] }),
    /* @__PURE__ */ jsx("button", { className: " hidden cursor-pointer absolute -left-10 top-1/2 -translate-y-1/2 z-20 w-10.5 h-10.5 bg-[#3f9065] rounded-full lg:flex items-center justify-center text-white hover:bg-[#bf1000] duration-300", children: /* @__PURE__ */ jsx(NavigateBeforeIcon, { size: 20 }) }),
    /* @__PURE__ */ jsx("button", { className: " hidden cursor-pointer  absolute -right-10 top-1/2 -translate-y-1/2 z-20 w-10.5 h-10.5 bg-[#3f9065] rounded-full lg:flex items-center justify-center text-white hover:bg-[#bf1000] duration-300", children: /* @__PURE__ */ jsx(NavigateNextIcon, { size: 20 }) })
  ] });
}
function meta({}) {
  return [{
    title: "Task Azzrk"
  }, {
    name: "description",
    content: "Welcome to React Router!"
  }];
}
const home = UNSAFE_withComponentProps(function Home() {
  return /* @__PURE__ */ jsxs("div", {
    className: "overflow-hidden",
    children: [/* @__PURE__ */ jsx(InfoBar, {}), /* @__PURE__ */ jsx(NavBar, {}), /* @__PURE__ */ jsx(HeroSection, {}), /* @__PURE__ */ jsx(TitleSections, {
      subtitle: "من المذاق الشرقي الأصيل إلى النكهات العالمية… في سفرة، كل طبق هو حكاية",
      children: /* @__PURE__ */ jsxs("p", {
        className: "text-[18px] md:text-[28px] font-bold",
        children: ["استكشف أقسام ", /* @__PURE__ */ jsx("span", {
          className: "text-[#EB1400]",
          children: "قائمتنا"
        })]
      })
    }), /* @__PURE__ */ jsx(DishSections, {}), /* @__PURE__ */ jsx(TitleSections, {
      subtitle: "دلّل نفسك بأشهى الأطباق المختارة مع خصومات حصرية",
      children: /* @__PURE__ */ jsx("p", {
        className: "text-[18px] md:text-[28px] font-bold",
        children: "تجربة فاخرة بسعر أخف"
      })
    }), /* @__PURE__ */ jsx(MealsSection, {}), /* @__PURE__ */ jsx(TitleSections, {
      subtitle: "آراء عملائنا تثبت تميزنا، وكل تجربة معهم تزيدنا فخر",
      scale: true,
      children: /* @__PURE__ */ jsx("p", {
        className: "text-[18px] md:text-[28px] font-bold",
        children: "قالوا عن سفرة "
      })
    }), /* @__PURE__ */ jsx(TestimonialSection, {}), /* @__PURE__ */ jsx(Footer, {})]
  });
});
const route1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: home,
  meta
}, Symbol.toStringTag, { value: "Module" }));
const serverManifest = { "entry": { "module": "/assets/entry.client-jJFVGvcu.js", "imports": ["/assets/chunk-EPOLDU6W-Der3-yrM.js"], "css": [] }, "routes": { "root": { "id": "root", "parentId": void 0, "path": "", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": true, "module": "/assets/root-DwkZ8qaH.js", "imports": ["/assets/chunk-EPOLDU6W-Der3-yrM.js"], "css": ["/assets/root-COD6UrkZ.css"], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/home": { "id": "routes/home", "parentId": "root", "path": void 0, "index": true, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/home-DBFVBSKb.js", "imports": ["/assets/chunk-EPOLDU6W-Der3-yrM.js"], "css": ["/assets/home-CWKoOETp.css"], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 } }, "url": "/assets/manifest-9030794b.js", "version": "9030794b", "sri": void 0 };
const assetsBuildDirectory = "build\\client";
const basename = "/";
const future = { "unstable_optimizeDeps": false, "unstable_subResourceIntegrity": false, "unstable_trailingSlashAwareDataRequests": false, "v8_middleware": false, "v8_splitRouteModules": false, "v8_viteEnvironmentApi": false };
const ssr = true;
const isSpaMode = false;
const prerender = [];
const routeDiscovery = { "mode": "lazy", "manifestPath": "/__manifest" };
const publicPath = "/";
const entry = { module: entryServer };
const routes = {
  "root": {
    id: "root",
    parentId: void 0,
    path: "",
    index: void 0,
    caseSensitive: void 0,
    module: route0
  },
  "routes/home": {
    id: "routes/home",
    parentId: "root",
    path: void 0,
    index: true,
    caseSensitive: void 0,
    module: route1
  }
};
const allowedActionOrigins = false;
export {
  allowedActionOrigins,
  serverManifest as assets,
  assetsBuildDirectory,
  basename,
  entry,
  future,
  isSpaMode,
  prerender,
  publicPath,
  routeDiscovery,
  routes,
  ssr
};
