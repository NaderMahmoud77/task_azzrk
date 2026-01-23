// Import Icons
import RememberMeIcon from "@mui/icons-material/RememberMe";
import CallIcon from "@mui/icons-material/Call";
import EmailIcon from "@mui/icons-material/Email";
import { SiSnapchat, SiInstagram } from "react-icons/si";
import { FaFacebookF, FaTwitter } from "react-icons/fa";
// Mui
import Divider from "@mui/material/Divider";

// ====== Footer Component ====== //
export function Footer() {
  // data links
  let linkContact = [
    {
      icon: (
        <RememberMeIcon className="inline-block ml-1 text-[#FF9924] w-4.5 h-4.5" />
      ),
      text: "009612345678932",
      href: "tel:+009612345678932",
    },
    {
      icon: (
        <CallIcon className="inline-block ml-1 text-[#FF9924] w-4.5 h-4.5" />
      ),
      text: "009612345678932",
      href: "tel:+009612345678932",
    },
    {
      icon: (
        <EmailIcon className="inline-block ml-1 text-[#FF9924] w-4.5 h-4.5" />
      ),
      text: "https://salla.sa",
      href: "mailto:https://salla.sa",
    },
  ];

  // Data links important
  let linkImportant = [
    { text: "حسابي", href: "#" },
    { text: "سياسة الخصوصية", href: "#" },
    { text: "الشحن والاسترجاع", href: "#" },
    { text: "الشروط والأحكام", href: "#" },
    { text: "الدعم الفني", href: "#" },
  ];

  // data links flowing
  let linkFlowing = [
    { icon: <SiInstagram className="w-5 h-5" />, href: "#" },
    { icon: <FaTwitter className="w-5 h-5" />, href: "#" },
    { icon: <SiSnapchat className="w-5 h-5" />, href: "#" },
    { icon: <FaFacebookF className="w-5 h-5" />, href: "#" },
  ];

  // JSX Component
  return (
    <footer className="bg-[#072F25] text-white px-4 xl:px-12 md:pt-16 relative overflow-hidden ">
      <div className="container mx-auto pa-4">
        {/* ===== Header ===== */}
        <div className="grid grid-cols-3 gap-3 items-center mt-3 md:mt-0">
          <Divider sx={{ borderColor: "#A1A1A1" }} />
          <img
            src="/images/all/logo_footer.png"
            alt="logo"
            className="w-[206.88px] h-25.75 object-contain mx-auto"
          />
          <Divider sx={{ borderColor: "#A1A1A1" }} />
        </div>
        {/* ===== Content ===== */}
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-6 place-items-center md:place-items-start text-center md:text-start py-10 px-4">
          <div>
            <p className="text-xl mb-4">حسابي</p>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="#"
                  className="hover:underline duration-200 font-light text-[16px] opacity-80"
                >
                  حسابي
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:underline duration-200 text-[#FF9924]  font-light text-[16px]"
                >
                  طلباتي
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:underline duration-200 font-light text-[16px]  opacity-80"
                >
                  سله المشتربات
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:underline duration-200 font-light text-[16px]  opacity-80"
                >
                  المفضلة
                </a>
              </li>
            </ul>
          </div>
          {/* Social */}
          <div>
            <p className="text-xl mb-4">روابط مهمة</p>
            <ul className="flex flex-col gap-3">
              {linkImportant.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="hover:underline duration-200 font-light text-[16px] opacity-80"
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">تواصل معنا</h3>
            <ul className="flex flex-col gap-3">
              {linkContact.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="hover:underline duration-200 font-light text-[16px] opacity-80 flex items-center"
                  >
                    {item.icon}
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Flowing */}
          <div>
            <h3 className="text-lg font-bold mb-4">تابعنا على</h3>
            <ul className="flex items-center gap-3">
              {linkFlowing.map((item, index) => (
                <li
                  key={index}
                  className="w-9 h-9 border-[0.5px] border-[#3F9065] rounded-lg flex justify-center items-center  hover:bg-[#FF9924] duration-200"
                >
                  <a href={item.href} className="w-[21.16px] h-[21.16px]">
                    {item.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* ===== Divider ===== */}
        <Divider sx={{ borderColor: "#A1A1A1" }} />
        {/* ===== Footer ===== */}
        <div className="flex justify-center md:justify-between items-center flex-wrap py-4 gap-5 ">
          {/* Num */}
          <div className="flex items-center gap-2">
            <img
              src="/images/footer/vat.png"
              alt="vat"
              className="w-[19.65px] h-[26.21px] object-contain"
              loading="lazy"
            />
            <p className="text-[14px] font-light opacity-80">
              الرقم الضريبي : 546987552
            </p>
          </div>
          {/* CopyRight */}
          <p className="hidden md:block text-[14px] font-light opacity-80">
            جميع الحقوق محفوظة
          </p>
          {/* Images */}
          <div className="flex items-center gap-2">
            <img
              src="/images/footer/visa.svg"
              alt="visa"
              className="w-[57.79px] h-[27.99px] object-contain"
              loading="lazy"
            />
            <img
              src="/images/footer/master.svg"
              alt="master"
              className="w-[57.79px] h-[27.99px] object-contain"
              loading="lazy"
            />
            <img
              src="/images/footer/paypal.svg"
              alt="paypal"
              className="w-[57.79px] h-[27.99px] object-contain"
              loading="lazy"
            />
            <img
              src="/images/footer/mada.svg"
              alt="mada"
              className="w-[57.79px] h-[27.99px] object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Design */}
      <div className="absolute -top-45.5 left-1/2 -translate-x-1/2 w-64.75 h-64.75 hidden md:block">
        <img
          src="/images/footer/footer_top.png"
          alt="footer_img"
          loading="lazy"
        />
      </div>
      <div className="w-[119.95px] h-[53.79px] absolute -top-8 -right-4 md:top-4.5 md:right-0">
        <img
          src="/images/footer/footer_right.png"
          alt="footer_img"
          loading="lazy"
        />
      </div>
      <div className="w-[64.80px] h-[62.52px] md:w-[119.95px] md:h-[53.79px] absolute bottom-[150.44px] left-0 md:top-[350.44px] md:left-[-31.67px]">
        <img
          src="/images/footer/footer_left.png"
          alt="footer_img"
          loading="lazy"
        />
      </div>
    </footer>
  );
}
