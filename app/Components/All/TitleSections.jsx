export function TitleSections({ children, subtitle, scale }) {
  return (
    <div className="px-4 xl:px-12 text-center mt-16">
      {children}
      <p className="text-[14px] md:text-[18px] my-3 text-[#2F2F2F] font-light">
        {subtitle}
      </p>
      <img
        src="/images/all/separator.svg"
        alt="line"
        className="w-59 h-[11.698px] md:w-84.75 md:h-4.25 mx-auto"
        style={scale ? { transform: "scale(0.9)" } : {}}
      />
    </div>
  );
}
