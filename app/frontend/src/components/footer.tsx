export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] border-t border-[#333333]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex flex-col items-center gap-4">
          {/* Logo */}
          <a href="#" className="flex-shrink-0">
            <img
              src="/lvo-logo.svg"
              alt="Louisville Veterinary Orthopedics"
              className="h-8 sm:h-10 w-auto"
            />
          </a>

          {/* Coming Summer 2026 */}
          <p className="text-white/80 text-sm sm:text-base font-display font-semibold tracking-wide">
            Coming Summer 2026
          </p>

          {/* Copyright */}
          <p className="text-white/40 text-xs sm:text-sm">
            © {new Date().getFullYear()} Louisville Veterinary Orthopedics. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}