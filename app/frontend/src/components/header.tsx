export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#1A1A1A] border-b border-[#333333]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile: stacked layout, Desktop: side-by-side */}
        <div className="flex flex-col items-center py-3 gap-1 sm:flex-row sm:justify-center sm:relative sm:h-20 sm:py-0 sm:gap-0">
          {/* Logo */}
          <a href="#" className="flex-shrink-0 sm:absolute sm:left-0">
            <img
              src="/lvo-logo.svg"
              alt="Louisville Veterinary Orthopedics"
              className="h-7 sm:h-10 w-auto"
            />
          </a>

          {/* Coming Summer 2026 - centered */}
          <span className="text-white text-lg sm:text-2xl md:text-3xl font-display font-semibold tracking-wide whitespace-nowrap">
            Coming Summer 2026
          </span>
        </div>
      </div>
    </header>
  );
}