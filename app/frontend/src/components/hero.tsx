export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://mgx-backend-cdn.metadl.com/generate/images/1154503/2026-05-04/n5pcpviaafla/hero-dog-running-field.png')`,
        }}
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <h1
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white leading-tight tracking-tight"
          style={{ fontFamily: "'Mondia', serif", fontWeight: 800 }}
        >
          play fetch.
          <br />
          <span className="text-white/90">(again)</span>
        </h1>
        <p className="mt-6 sm:mt-8 text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
          Louisville Veterinary Orthopedics — specialized surgical care that gets your pet back to doing what they love.
        </p>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#1A1A1A] to-transparent" />
    </section>
  );
}