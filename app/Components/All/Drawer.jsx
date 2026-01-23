// Mui
import Drawer from "@mui/material/Drawer";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Divider, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
// Icons
import { SiSnapchat, SiInstagram } from "react-icons/si";
import { FaFacebookF, FaTwitter } from "react-icons/fa";

// Component
export function DrawerPage({ openDrawer, setOpenDrawer }) {
  // Links Data
  let navLinks = [
    { title: "الأطباق الرئيسية" },
    { title: "قائمة الطعام" },
    { title: "العروض والخصومات" },
    { title: "المدونة" },
  ];

  // data links flowing
  let linkFlowing = [
    { icon: <SiInstagram className="w-5 h-5" />, href: "#" },
    { icon: <FaTwitter className="w-5 h-5" />, href: "#" },
    { icon: <SiSnapchat className="w-5 h-5" />, href: "#" },
    { icon: <FaFacebookF className="w-5 h-5" />, href: "#" },
  ];

  // == JSX == //
  return (
    <div>
      <Drawer
        open={openDrawer}
        onClose={() => setOpenDrawer(false)}
        anchor={"right"}
        PaperProps={{
          sx: {
            width: 230,
            backgroundColor: "#F7F2E2",
            position: "relative",
          },
        }}
      >
        {/* Close Button */}
        <IconButton
          onClick={() => setOpenDrawer(false)}
          sx={{
            position: "absolute",
            top: 12,
            left: 12,
          }}
        >
          <CloseIcon />
        </IconButton>
        {/* =========== Content =========== */}
        <div className="p-4">
          {/* Logo */}
          <div className="w-[98.41px] h-12.25 mx-auto cursor-pointer my-12">
            <img src="/images/all/logo.png" alt="" />
          </div>
          {/*  ===== Links ===== */}
          <ul>
            <li className="my-2">
              <span className="font-bold text-[16px] text-[#072F25] cursor-pointer">
                الرئيسية
              </span>
              <KeyboardArrowDownIcon sx={{ fontSize: 20 }} color="#072F25" />
            </li>
            <Divider />
            {navLinks.map((link, index) => (
              <li key={index} className="cursor-pointer">
                <span className="text-[16px] my-2! block">{link.title}</span>
                <Divider />
              </li>
            ))}
            <Divider />
          </ul>
          {/* ==== Flowing ==== */}
          <div className="mt-16">
            <h3 className="text-lg font-bold mb-4 text-center">تابعنا على</h3>
            <ul className="flex items-center justify-center gap-3">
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
      </Drawer>
    </div>
  );
}
