// Icon Imports
import { SiSnapchat, SiWhatsapp, SiInstagram } from "react-icons/si";
import { FaFacebookF } from "react-icons/fa";

export function InfoBar() {
  // icon Data
  let contactIcons = [
    { icon: <SiSnapchat size={12} /> },
    { icon: <SiWhatsapp size={12} /> },
    { icon: <SiInstagram size={12} /> },
    { icon: <FaFacebookF size={12} /> },
  ];

  //   JSX Return
  return (
    <div className="bg-[#072F25] text-white p-2">
      <div className="container mx-auto xl:px-12 flex justify-center lg:justify-between items-center">
        {/* Info Bar Content */}
        <div className="flex justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <img src="/images/all/infoNav/location.png" alt="image_location" />
            <span className="text-[9px] sm:text-[12px]">السعودية, الرياض</span>
          </div>
          <div className="border border-[#B9B9B9] h-4"></div>

          <div className="lg:flex items-center gap-1.5 hidden">
            <img src="/images/all/infoNav/email.png" alt="image_emial" />
            <span className="text-[12px]">info@sofrah.com</span>
          </div>
          <div className="border border-[#B9B9B9] h-4 hidden lg:block"></div>

          <div className="flex items-center gap-1.5">
            <img src="/images/all/infoNav/time.png" alt="image_time" />
            <span className="text-[9px] sm:text-[12px]">
              مفتوح في مواقيت العمل: 9 صباحا الي 10 مساء
            </span>
          </div>
        </div>

        {/* contact us */}
        <div className=" hidden lg:flex justify-between items-center gap-3.5">
          <div className="flex items-center gap-1.5">
            <img src="/images/all/infoNav/call.png" alt="image_call" />
            <span dir="ltr" className="text-[12px]">
              +966 50 123 4567
            </span>
          </div>

          <div className="border border-[#B9B9B9] h-4"></div>

          {/* Social Media Icons */}
          <div className="flex items-center gap-1.5">
            {contactIcons.map((iconObj, index) => (
              <div
                key={index}
                className="relative cursor-pointer border w-5.25 h-5.25 rounded-full flex justify-center items-center"
              >
                <span className="absolute left-1/2 top-1/2 transform -translate-1/2">
                  {iconObj.icon}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
