const technologies = [
  {
    title: 'Arthroscopy',
    description:
      'Minimally invasive joint surgery using advanced camera technology, resulting in smaller incisions, less post-operative pain, and faster recovery for your pet.',
    image: '/assets/knee-arthroscopy.jpg',
    imageClass: 'object-cover object-center scale-110',
  },
  {
    title: '3D Printing for Surgical Planning',
    description:
      '3D printing custom patient models allows us to ensure the best results by virtually and physically rehearsing surgery on to-scale models — reducing anesthetic time and improving accuracy.',
    image: '/assets/3d-printing-screenshot.png',
    imageClass: 'object-contain p-4',
  },
  {
    title: 'Intraoperative C-Arm',
    description:
      'Real-time fluoroscopic imaging during surgery allows for precise implant placement and immediate verification, reducing the need for revision surgeries and improving accuracy.',
    image: 'https://mgx-backend-cdn.metadl.com/generate/images/1154503/2026-05-04/n5lto4yaafma/fuji-persona-cs-c-arm.png',
    imageClass: 'object-cover',
  },
];

export default function AdvancedProcedures() {
  return (
    <section id="procedures" className="bg-[#1A1A1A] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[#2E7D32] font-semibold text-sm tracking-widest uppercase mb-3">
            Specialized Care
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Board-Certified Expertise
          </h2>
          <p className="mt-6 text-white/70 max-w-3xl mx-auto text-lg leading-relaxed">
            All surgeries are performed by a diplomate of the American College of Veterinary Surgeons (ACVS) — the highest level of surgical credentialing in veterinary medicine. Achieving diplomate status requires years of rigorous specialized training, published research, and successful completion of comprehensive board examinations. This means your pet is in the hands of a surgeon who has dedicated their career to mastering orthopedic surgery.
          </p>
          <p className="mt-4 text-white/60 max-w-3xl mx-auto text-lg leading-relaxed">
            We leverage advanced technology to improve accuracy and reduce patient trauma, including:
          </p>
        </div>

        {/* Technology Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {technologies.map((tech) => (
            <div
              key={tech.title}
              className="group relative overflow-hidden rounded-lg bg-[#333333] hover:bg-[#3A3A3A] transition-colors"
            >
              {/* Image */}
              <div className="h-48 sm:h-56 overflow-hidden">
                <img
                  src={tech.image}
                  alt={tech.title}
                  className={`w-full h-full ${tech.imageClass} group-hover:scale-105 transition-transform duration-500`}
                />
              </div>
              {/* Content */}
              <div className="p-6 sm:p-8">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-3">
                  {tech.title}
                </h3>
                <p className="text-white/70 leading-relaxed">{tech.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}