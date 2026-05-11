import { Button } from '@/components/ui/button';

export default function Contact() {
  return (
    <section id="contact" className="bg-[#1A1A1A] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#2E7D32] font-semibold text-sm tracking-widest uppercase mb-3">
            Get in Touch
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Contact Us
          </h2>
          <p className="text-white/60 text-lg leading-relaxed mb-12">
            Whether you're a referring veterinarian or a pet owner seeking specialized orthopedic care, we're here to help. Reach out to us directly or refer a patient through our online portal.
          </p>

          {/* Contact Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
            {/* Address */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-[#2E7D32]/20 flex items-center justify-center">
                <svg className="w-7 h-7 text-[#2E7D32]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-display text-lg font-bold text-white">Visit Us</h3>
              <p className="text-white/70">
                3207 Preston Hwy<br />
                Louisville, KY 40213
              </p>
            </div>

            {/* Phone */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-[#2E7D32]/20 flex items-center justify-center">
                <svg className="w-7 h-7 text-[#2E7D32]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="font-display text-lg font-bold text-white">Call Us</h3>
              <a href="tel:5024028288" className="text-white/70 hover:text-[#2E7D32] transition-colors">
                (502) 402-8288
              </a>
            </div>
          </div>

          {/* Referring Veterinarians CTA */}
          <div className="bg-[#333333] rounded-lg p-8 sm:p-10">
            <h3 className="font-display text-2xl font-bold text-white mb-3">
              Referring Veterinarians
            </h3>
            <p className="text-white/60 mb-6 leading-relaxed">
              Submit a patient referral directly through our electronic medical record system. After completion, please ask your client to contact us to get scheduled. Do not hesitate to reach out with questions or for consultation.
            </p>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <Button className="bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-semibold px-8 py-3 text-base rounded-sm">
                Refer a Patient
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}