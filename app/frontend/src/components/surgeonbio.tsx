export default function SurgeonBio() {
  return (
    <section id="surgeon" className="bg-[#111111] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-lg overflow-hidden shadow-2xl">
                <img
                  src="/assets/kyle-restle-headshot.jpg"
                  alt="Dr. Kyle Restle, DVM, DACVS"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Accent border */}
              <div className="absolute -bottom-3 -right-3 w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-lg border-2 border-[#2E7D32] -z-10" />
            </div>
          </div>

          {/* Bio Content */}
          <div className="max-w-xl">
            <p className="text-[#2E7D32] font-semibold text-sm tracking-widest uppercase mb-3">
              Your Surgeon
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
              Kyle Restle, DVM, DACVS
            </h2>
            <p className="text-white/50 text-sm uppercase tracking-wider mb-6">
              (Diplomate, American College of Veterinary Surgeons)
            </p>

            <div className="space-y-4 text-white/70 text-lg leading-relaxed">
              <p>
                A Kentucky native, Dr. Kyle Restle grew up with a deep passion for animals strengthened under the guidance of his Godfather, a now retired veterinarian. From a young age he was exposed to veterinary surgery and approached his education with the specific goal of becoming a surgeon. He studied at the University of Kentucky before earning his Doctor of Veterinary Medicine from Auburn University, then completed his advanced surgical training at the University of Tennessee.
              </p>
              <p>
                For the past six years, Dr. Restle has served the Louisville community as a
                board-certified specialist surgeon, building a reputation for exceptional care
                and surgical outcomes. Opening an orthopedic-only clinic has been a major focus
                of his professional career, and he is excited to bring that vision to life right
                here in Louisville.
              </p>
            </div>

            {/* Credentials */}
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center px-4 py-2 rounded-sm bg-[#2E7D32]/15 text-[#4CAF50] text-sm font-medium border border-[#2E7D32]/30">
                University of Kentucky
              </span>
              <span className="inline-flex items-center px-4 py-2 rounded-sm bg-[#2E7D32]/15 text-[#4CAF50] text-sm font-medium border border-[#2E7D32]/30">
                Auburn University
              </span>
              <span className="inline-flex items-center px-4 py-2 rounded-sm bg-[#2E7D32]/15 text-[#4CAF50] text-sm font-medium border border-[#2E7D32]/30">
                University of Tennessee
              </span>
              <span className="inline-flex items-center px-4 py-2 rounded-sm bg-[#2E7D32]/15 text-[#4CAF50] text-sm font-medium border border-[#2E7D32]/30">
                DACVS
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}