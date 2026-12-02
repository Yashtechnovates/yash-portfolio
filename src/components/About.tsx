
import {
  CheckCircle2,
  Code2,
  Database,
  Layers,
  BrainCircuit,
  ShieldCheck,
  Cloud,
  GraduationCap,
  Users,
  Lightbulb,
  Target,
  Rocket,
} from 'lucide-react';

const domains = [
  {
    icon: BrainCircuit,
    title: 'AI / Machine Learning',
    description:
      'Predictive models, Natural Language Processing, computer vision, and intelligent automation built to solve real-world business challenges.',
  },
  {
    icon: Database,
    title: 'AI / Data Science',
    description:
      'Data pipelines, analytics, dashboards, and meaningful insights that transform raw data into smarter business decisions.',
  },
  {
    icon: Code2,
    title: 'Full Stack Development',
    description:
      'Scalable web applications using MongoDB, Express.js, React, Angular, and Node.js, from concept to deployment.',
  },
  {
    icon: ShieldCheck,
    title: 'Cybersecurity',
    description:
      'Vulnerability assessment, secure development practices, application security, and cybersecurity awareness.',
  },
  {
    icon: Cloud,
    title: 'Cloud Computing',
    description:
      'Modern cloud architecture, application migration, infrastructure, and deployment using leading cloud platforms.',
  },
  {
    icon: Layers,
    title: 'DevOps',
    description:
      'CI/CD pipelines, containerization, deployment automation, and streamlined workflows for reliable software delivery.',
  },
];

const focuses = [
  'Business Websites & Web Applications',
  'AI/ML & Data Science Projects',
  'Full Stack Development',
  'Cybersecurity Solutions',
  'Cloud Computing & DevOps',
  'Student Internships & Training',
];

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'Turning creative ideas into smart technology solutions.',
    style: 'from-blue-50 to-sky-100',
  },
  {
    icon: Target,
    title: 'Quality',
    description:
      'Delivering reliable, scalable and result-driven solutions.',
    style: 'from-indigo-50 to-blue-100',
  },
  {
    icon: Rocket,
    title: 'Growth',
    description:
      'Building skills and creating opportunities for future professionals.',
    style: 'from-sky-50 to-indigo-100',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-16 bg-gradient-to-b from-slate-50 via-blue-50/40 to-indigo-50/30 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* 1. About Header */}
        <div className="text-center mb-16">

          <span className="inline-block text-blue-700 bg-blue-100 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
            Who We Are
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-5 mb-5">
  About{" "}
  <span className="text-gray-900">
    YASH <span className="text-orange-500">TECHNOVATES</span>
  </span>
</h2>

          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mx-auto mb-5" />

          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Empowering Innovation. Building Skills. Shaping the Future.
          </p>
        </div>

        {/* 2. Company Introduction */}
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-white rounded-3xl border border-blue-100 shadow-lg px-7 py-12 md:px-16 md:py-16 text-center mb-20">

          {/* Decorative Background */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-indigo-200/30 rounded-full blur-3xl" />

          <div className="relative z-10">

            <div className="inline-flex items-center gap-2 text-blue-700 font-semibold text-sm mb-5">
              <Code2 className="w-5 h-5" />
              INNOVATION MEETS TECHNOLOGY
            </div>

            <h3 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight max-w-4xl mx-auto mb-7">
              Transforming Ideas into
              <span className="text-blue-600"> Digital Excellence.</span>
            </h3>

            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mx-auto mb-8" />

            <div className="max-w-4xl mx-auto space-y-5 text-gray-600 text-base md:text-lg leading-8">

              <p>
                YASH TECHNOVATES is a technology-driven company powered by
                an expert team of passionate and skilled professionals.
                We specialize in delivering innovative digital solutions,
                advanced technology services, and industry-focused
                learning experiences.
              </p>

              <p>
                Our expertise covers{' '}
                <strong className="text-gray-900">
                  Artificial Intelligence, Machine Learning, Data Science,
                  Full Stack Development, Cybersecurity, Cloud Computing,
                  and DevOps.
                </strong>{' '}
                We transform business ideas into practical, scalable,
                and high-quality technology solutions.
              </p>

              <p>
                Beyond client services, we empower students through
                hands-on training, industry-oriented internships,
                live projects, and expert mentorship. We bridge the
                gap between classroom education and industry expectations,
                helping learners become confident, industry-ready professionals.
              </p>

            </div>

            <div className="mt-9 inline-flex items-center gap-2 text-blue-700 font-semibold bg-white/80 border border-blue-100 shadow-sm px-6 py-3 rounded-full">
              <Users className="w-5 h-5" />
              Powered by an Expert Technology Team
            </div>

          </div>
        </div>

        {/* 3. Why Choose Us */}
        <div className="mb-20">

          <div className="text-center mb-12">

            <span className="text-blue-600 text-sm font-bold uppercase tracking-widest">
              Why Work With Us
            </span>

            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
              Why Choose YASH TECHNOVATES?
            </h3>

            <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Combining technical expertise, innovative thinking,
              and practical experience to deliver value and create
              opportunities.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-7">

            {values.map(({ icon: Icon, title, description, style }, index) => (
              <div
                key={title}
                className={`group bg-gradient-to-br ${style} rounded-2xl p-8 border border-blue-100 shadow-sm hover:shadow-xl hover:border-blue-300 hover:-translate-y-2 transition-all duration-300`}
              >

                <div className="w-14 h-14 bg-white shadow-sm rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                  <Icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                </div>


                <h4 className="text-xl font-bold text-gray-900 mt-2 mb-3">
                  {title}
                </h4>

                <p className="text-gray-600 leading-relaxed text-sm">
                  {description}
                </p>

                <div className="w-10 h-1 bg-blue-500 rounded-full mt-6 group-hover:w-20 transition-all duration-300" />

              </div>
            ))}

          </div>
        </div>

        {/* 4. Our Services */}
        <div className="mb-20">

          <div className="text-center mb-12">

            <span className="text-blue-600 text-sm font-bold uppercase tracking-widest">
              What We Do
            </span>

            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
              Our Key Services
            </h3>

            <p className="text-gray-500 max-w-2xl mx-auto">
              Comprehensive technology solutions and practical
              learning programs designed for businesses and students.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {focuses.map((f, index) => (
              <div
                key={f}
                className="group flex items-center gap-4 bg-gradient-to-r from-indigo-50 to-blue-50 border border-blue-100 rounded-xl p-5 hover:from-blue-100 hover:to-indigo-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >

                <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm group-hover:bg-blue-600 transition-colors duration-300">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
                </div>

                <span className="text-gray-700 font-semibold text-sm">
                  {f}
                </span>

              </div>
            ))}

          </div>
        </div>

        {/* 5. Our Domains */}
        <div className="mb-20">

          {/* Section Heading */}
          <div className="text-center mb-14">

            <span className="inline-block text-blue-700 bg-blue-100 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
              What We Specialize In
            </span>

            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-5 mb-4">
              Our Domains
            </h3>

            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mx-auto mb-5" />

            <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Explore our core technology domains where our expert team
              delivers innovative solutions, industry-focused projects,
              and practical learning experiences.
            </p>

          </div>

          {/* Domain Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {domains.map(({ icon: Icon, title, description }, index) => (
              <div
                key={title}
                className="group relative bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50 rounded-2xl p-7 border border-blue-100 shadow-md hover:shadow-2xl hover:border-blue-300 hover:-translate-y-2 transition-all duration-300 overflow-hidden"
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

                  {/* Content */}
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
                    {title}
                  </h4>

                  <p className="text-gray-600 text-sm leading-7">
                    {description}
                  </p>

                  {/* Bottom Accent */}
                  <div className="w-10 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mt-6 group-hover:w-20 transition-all duration-300" />

                </div>
              </div>
            ))}

          </div>
        </div>

        {/* 6. Bottom Tagline */}
        

      </div>
    </section>
  );
}
