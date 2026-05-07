import { Zap, IndianRupee , Palette, Smartphone, MessageSquare, ShieldCheck } from 'lucide-react';

const reasons = [
  {
    icon: Zap,
    title: 'Fast Delivery',
    description: 'We deliver projects quickly without compromising on quality. Most projects are live within 3–7 business days.',
    color: 'bg-amber-100 text-amber-600',
  },
  {
    icon: IndianRupee,
    title: 'Affordable Pricing',
    description: 'Premium quality websites at budget-friendly prices. Get the best value for your investment.',
    color: 'bg-green-100 text-green-600',
  },
  {
    icon: Palette,
    title: 'Modern Design',
    description: 'Clean, professional, and visually stunning designs that make your brand stand out from the competition.',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: Smartphone,
    title: 'Mobile Responsive',
    description: 'Every website we build looks and works perfectly on all screen sizes — mobile, tablet, and desktop.',
    color: 'bg-cyan-100 text-cyan-600',
  },
  {
    icon: MessageSquare,
    title: 'Friendly Communication',
    description: 'We keep you in the loop throughout the project. Clear updates and fast responses, always.',
    color: 'bg-rose-100 text-rose-600',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assured',
    description: 'Thoroughly tested websites with clean code, fast load times, and SEO-friendly structure.',
    color: 'bg-teal-100 text-teal-600',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Our Edge</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-3 mb-4">
            Why Choose Us
          </h2>
          <div className="w-16 h-1 bg-blue-600 rounded-full mx-auto mb-6" />
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            We're not just developers — we're partners in your business growth
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map(({ icon: Icon, title, description, color }) => (
            <div
              key={title}
              className="group relative bg-gray-50 rounded-2xl p-7 border border-gray-100 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-gray-900 font-bold text-lg mb-3">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{description}</p>

              {/* Hover accent */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-b-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-white text-2xl md:text-3xl font-extrabold mb-2">
              Ready to grow your business online?
            </h3>
            <p className="text-blue-100 text-base">
              Let's start building your dream website today.
            </p>
          </div>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex-shrink-0 bg-white hover:bg-gray-100 text-blue-700 font-bold px-8 py-4 rounded-full text-base transition-all duration-300 shadow-lg hover:-translate-y-0.5 whitespace-nowrap"
          >
            Get Free Quote
          </button>
        </div>
      </div>
    </section>
  );
}
