// import icons
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import MenuIcon from "@mui/icons-material/Menu";

export function NavBar({ toggleDrawer }) {
  // Links Data
  let navLinks = [
    { title: "الأطباق الرئيسية" },
    { title: "قائمة الطعام" },
    { title: "العروض والخصومات" },
    { title: "المدونة" },
  ];

  // Icons Data
  let navIcons = [
    { icon: "/images/all/uil_search.svg", alt: "icon search" },
    { icon: "/images/all/favorite.svg", alt: "icon favorite" },
    { icon: "/images/all/shopping-cart.svg", alt: "icon cart" },
    { icon: "/images/all/user.svg", alt: "icon user" },
  ];

  // JSX Return
  return (
    <nav className="bg-white relative py-2 lg:py-0 lg:h-25 flex items-center">
      {/* NavBar content goes here */}
      <div className="container mx-auto px-4 xl:px-12 flex justify-between items-center">
        {/* Logo */}
        <div className="w-[98.41px] h-12.25 lg:w-[153.44px] lg:h-[76.39px] cursor-pointer">
          <img src="/images/all/logo.png" alt="" />
        </div>
        {/* Links */}
        <ul className="hidden lg:flex items-center gap-8">
          <li>
            <span className="font-bold text-[16px] text-[#072F25] cursor-pointer">
              الرئيسية
            </span>
            <KeyboardArrowDownIcon sx={{ fontSize: 20 }} color="#072F25" />
          </li>
          {navLinks.map((link, index) => (
            <li key={index} className="cursor-pointer">
              <span className="text-[16px]">{link.title}</span>
            </li>
          ))}
        </ul>
        <div className="flex gap-2 items-center">
          {/* icons */}
          <div className="flex items-center gap-3">
            {navIcons.map((iconObj, index) => (
              <div
                key={index}
                className={`
        w-9 h-9 cursor-pointer border rounded-full flex justify-center items-center border-[#C8C8C8]
        ${iconObj.alt === "icon favorite" ? "hidden sm:flex" : ""} 
      `}
              >
                <img src={iconObj.icon} alt={iconObj.alt} />
              </div>
            ))}
          </div>
          {/* Menu Icon */}
          <div className="lg:hidden cursor-pointer" onClick={toggleDrawer}>
            <MenuIcon sx={{ fontSize: 32 }} />
          </div>
        </div>
      </div>
      {/* Design */}
      <div className="absolute -right-4 bottom-3 hidden xl:block">
        <img src="/images/all/design_right.png" alt="design_right" />
      </div>
    </nav>
  );
}
