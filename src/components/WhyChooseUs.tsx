
import {
  Zap,
  IndianRupee,
  Palette,
  Smartphone,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';

const reasons = [
  {
    icon: Zap,
    title: 'Fast Delivery',
    description:
      'We deliver projects quickly without compromising on quality. Most projects are live within 3–7 business days.',
  },
  {
    icon: IndianRupee,
    title: 'Affordable Pricing',
    description:
      'Premium quality websites at budget-friendly prices. Get the best value for your investment.',
  },
  {
    icon: Palette,
    title: 'Modern Design',
    description:
      'Clean, professional, and visually stunning designs that make your brand stand out from the competition.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Responsive',
    description:
      'Every website we build looks and works perfectly on all screen sizes — mobile, tablet, and desktop.',
  },
  {
    icon: MessageSquare,
    title: 'Friendly Communication',
    description:
      'We keep you in the loop throughout the project. Clear updates and fast responses, always.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assured',
    description:
      'Thoroughly tested websites with clean code, fast load times, and SEO-friendly structure.',
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why"
      className="py-16 bg-gradient-to-b from-slate-50 via-blue-50/40 to-indigo-50/30 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-16">

          <span className="inline-block text-blue-700 bg-blue-100 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
            Our Edge
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-5 mb-5">
            Why Choose <span className="text-blue-600">Us?</span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mx-auto mb-6" />

          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            We're not just developers — we're partners in your business growth.
            Combining creativity, technology, and commitment to deliver
            digital solutions that make a difference.
          </p>

        </div>

        {/* Why Choose Us Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {reasons.map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              className="group relative overflow-hidden bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50 rounded-2xl p-7 border border-blue-100 shadow-sm hover:shadow-2xl hover:border-blue-300 hover:-translate-y-2 transition-all duration-300"
            >

              {/* Decorative Background */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-200 rounded-full opacity-20 group-hover:opacity-50 transition-opacity duration-300" />

              <div className="relative z-10">

                {/* Icon and Number */}
                <div className="flex items-center justify-between mb-7">

                  <div className="w-14 h-14 bg-white shadow-sm rounded-2xl flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
                    <Icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors duration-300" />
                  </div>

                  <span className="text-3xl font-extrabold text-blue-200 group-hover:text-blue-300 transition-colors">
                    0{index + 1}
                  </span>

                </div>

                {/* Card Content */}
                <h3 className="text-gray-900 font-bold text-xl mb-3 group-hover:text-blue-700 transition-colors duration-300">
                  {title}
                </h3>

                <p className="text-gray-600 text-sm leading-7">
                  {description}
                </p>

                {/* Bottom Accent */}
                <div className="w-10 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mt-6 group-hover:w-20 transition-all duration-300" />

              </div>

            </div>
          ))}

        </div>

        {/* CTA Banner */}
        <div className="relative overflow-hidden mt-16 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-800 rounded-3xl p-10 md:p-12 shadow-xl">

          {/* Decorative Background */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">

            {/* CTA Content */}
            <div className="text-center md:text-left">

              <span className="text-blue-200 font-semibold text-sm uppercase tracking-widest">
                Let's Build Something Great
              </span>

              <h3 className="text-white text-2xl md:text-3xl font-extrabold mt-3 mb-3">
                Ready to Grow Your Business Online?
              </h3>

              <p className="text-blue-100 text-base leading-relaxed">
                Let's start building your dream website today.
              </p>

            </div>

            {/* CTA Button */}
            <button
              onClick={() =>
                document.querySelector('#contact')?.scrollIntoView({
                  behavior: 'smooth',
                })
              }
              className="flex-shrink-0 bg-white hover:bg-blue-50 text-blue-700 font-bold px-8 py-4 rounded-full text-base transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 whitespace-nowrap"
            >
              Get Free Quote
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
