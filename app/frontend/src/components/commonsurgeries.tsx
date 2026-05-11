const surgeries = [
  {
    name: 'TPLO',
    blurb: 'Stabilizes the stifle after CCL rupture by leveling the tibial plateau.',
    link: 'https://www.acvs.org/small-animal/cranial-cruciate-ligament-disease/',
  },
  {
    name: 'Patella Luxation Repair',
    blurb: 'Realigns the kneecap to prevent dislocation and restore limb function.',
    link: 'https://www.acvs.org/small-animal/patellar-luxations/',
  },
  {
    name: 'Long Bone Fracture Repair',
    blurb: 'Fixates femur, tibia, and humerus fractures using plates, screws, or nails.',
    link: 'https://www.acvs.org/small-animal/fractured-limbs/',
  },
  {
    name: 'Growth Plate Fracture Repair',
    blurb: 'Repairs developing bone fractures to preserve normal growth.',
    link: 'https://www.acvs.org/small-animal/salter-harris-fracture/',
  },
  {
    name: 'Elbow Dysplasia',
    blurb: 'Corrects abnormal elbow development including fragmented coronoid process.',
    link: 'https://www.acvs.org/small-animal/canine-elbow-dysplasia/',
  },
  {
    name: 'Angular Limb Deformity Correction',
    blurb: 'Corrects limb angulation with osteotomy to restore normal alignment.',
    link: 'https://www.acvs.org/small-animal/angular-limb-deformity-ald-in-dogs/',
  },
  {
    name: 'Carpal & Tarsal Arthrodesis',
    blurb: 'Fuses wrist or ankle joints to eliminate pain and restore stability.',
    link: 'https://www.acvs.org/small-animal/corrective-osteotomy/',
  },
  {
    name: 'OCD Treatment',
    blurb: 'Removes abnormal cartilage flaps to relieve joint pain and prevent arthritis.',
    link: 'https://www.acvs.org/small-animal/osteochondrosis-of-the-shoulder/',
  },
  {
    name: 'Femoral Head & Neck Ostectomy',
    blurb: 'Removes the femoral head to relieve hip pain in small dogs and cats.',
    link: 'https://www.acvs.org/small-animal/femoral-head-and-neck-excision/',
  },
  {
    name: 'Hip Luxation Correction',
    blurb: 'Reduces and stabilizes a dislocated hip to restore normal function.',
    link: 'https://www.acvs.org/small-animal/hip-luxation/',
  },
  {
    name: 'Elbow Luxation Correction',
    blurb: 'Reduces and stabilizes a dislocated elbow to restore joint congruity.',
    link: 'https://www.acvs.org/small-animal/canine-elbow-dysplasia/',
  },
  {
    name: 'Achilles Tendon Injury',
    blurb: 'Repairs partial or complete Achilles tears to restore hock extension.',
    link: 'https://www.acvs.org/small-animal/achilles-tendon-injuries/',
  },
];

export default function CommonSurgeries() {
  return (
    <section id="surgeries" className="bg-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[#2E7D32] font-semibold text-sm tracking-widest uppercase mb-3">
            Expertise
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A1A1A]">
            Commonly Performed Surgeries
          </h2>
          <p className="mt-4 text-[#6B6B6B] max-w-2xl mx-auto text-lg">
            Our surgical team performs these procedures daily, bringing deep experience and refined technique to every case. Click any procedure to learn more from the ACVS.
          </p>
        </div>

        {/* Surgery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {surgeries.map((surgery) => (
            <a
              key={surgery.name}
              href={surgery.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#F8F8F8] hover:bg-[#1A1A1A] border border-[#E5E5E5] hover:border-[#1A1A1A] rounded-lg p-5 transition-all duration-300 block"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display text-lg font-bold text-[#1A1A1A] group-hover:text-white transition-colors">
                  {surgery.name}
                </h3>
                <svg
                  className="w-4 h-4 text-[#6B6B6B] group-hover:text-white/60 transition-colors flex-shrink-0 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
              <p className="text-sm text-[#6B6B6B] group-hover:text-white/60 transition-colors leading-relaxed">
                {surgery.blurb}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}