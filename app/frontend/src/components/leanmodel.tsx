const pillars = [
  {
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Exceptional Value',
    description:
      'By focusing exclusively on orthopedics, we eliminate unnecessary overhead — allowing us to offer specialized surgical expertise at a fair and transparent price.',
  },
  {
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Available',
    description:
      'We understand that orthopedic injuries can\'t wait. Our streamlined practice means shorter wait times and faster scheduling for your pet\'s surgery.',
  },
  {
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: 'Well-Practiced',
    description:
      'Repetition builds mastery. Because we perform orthopedic surgeries every day, our team has the experience and precision that comes from focused, daily practice.',
  },
];

export default function LeanModel() {
  return (
    <section id="model" className="bg-[#F8F8F8] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative rounded-lg overflow-hidden shadow-2xl">
            <img
              src="https://mgx-backend-cdn.metadl.com/generate/images/1154503/2026-05-04/n5pcq2yaaflq/happy-dog-tennis-ball.png"
              alt="Happy dog running after recovery"
              className="w-full h-[400px] sm:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>

          {/* Content */}
          <div>
            <p className="text-[#2E7D32] font-semibold text-sm tracking-widest uppercase mb-3">
              Our Model
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-4">
              Lean Ortho-Only
            </h2>
            <p className="text-[#4A4A4A] text-lg mb-10 leading-relaxed">
              We do one thing, and we do it exceptionally well. By focusing solely on veterinary orthopedics, we deliver exceptional outcomes with outstanding value.
            </p>

            {/* Three Pillars */}
            <div className="space-y-8">
              {pillars.map((pillar) => (
                <div key={pillar.title} className="flex gap-5">
                  <div className="flex-shrink-0 w-14 h-14 rounded-full bg-[#2E7D32]/10 flex items-center justify-center text-[#2E7D32]">
                    {pillar.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#1A1A1A] mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-[#6B6B6B] leading-relaxed">{pillar.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}