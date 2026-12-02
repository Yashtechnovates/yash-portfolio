
import {
  GraduationCap,
  Laptop,
  Users,
  BookOpen,
  Code2,
  Award,
  Briefcase,
  FolderKanban,
  CheckCircle2,
  Rocket,
  Monitor,
  Building2,
  Lightbulb,
  ArrowRight,
  Star,
} from 'lucide-react';

const internshipModes = [
  {
    icon: Laptop,
    title: 'Online Internship',
    subtitle: 'Learn From Anywhere',
    description:
      'Develop your technical skills through interactive live sessions, expert mentor support, practical coding exercises, and guided project development from the comfort of your home.',
    features: [
      'Live interactive training sessions',
      'Dedicated mentor guidance',
      'Hands-on coding practice',
      'Real-time project development',
    ],
    gradient: 'from-sky-50 via-blue-50 to-indigo-50',
  },
  {
    icon: Building2,
    title: 'Offline Internship',
    subtitle: 'Learn Through Experience',
    description:
      'Experience classroom-style training at our centre with direct guidance from mentors, collaborative learning, practical sessions, and real-world project implementation.',
    features: [
      'Direct mentor interaction',
      'Classroom-based practical training',
      'Collaborative team activities',
      'Guided project implementation',
    ],
    gradient: 'from-indigo-50 via-blue-50 to-sky-50',
  },
];

const benefits = [
  {
    icon: FolderKanban,
    title: 'Real-World Projects',
    description:
      'Work on practical projects that help you understand real industry requirements and development workflows.',
  },
  {
    icon: Users,
    title: 'Expert Mentorship',
    description:
      'Receive continuous guidance, technical support, and feedback from experienced mentors.',
  },
  {
    icon: Code2,
    title: 'Practical Skills',
    description:
      'Strengthen your programming, problem-solving, debugging, and application development skills.',
  },
  {
    icon: Briefcase,
    title: 'Portfolio Development',
    description:
      'Build meaningful projects that showcase your technical knowledge and practical experience.',
  },
  {
    icon: Award,
    title: 'Internship Certificate',
    description:
      'Receive an internship completion certificate upon successfully meeting the program requirements.',
  },
  {
    icon: Rocket,
    title: 'Career Development',
    description:
      'Improve your confidence and prepare for future technical opportunities through practical exposure.',
  },
];

export default function InternshipPrograms() {
  return (
    <section
      id="internships"
      className="py-16 bg-gradient-to-b from-slate-50 via-blue-50/40 to-indigo-50/30 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-16">

          <span className="inline-flex items-center gap-2 text-blue-700 bg-blue-100 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
            <GraduationCap className="w-4 h-4" />
            Learn. Practice. Grow.
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-5 mb-5">
            Student <span className="text-blue-600">Programs</span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mx-auto mb-6" />

          <p className="text-gray-500 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Turn your academic knowledge into practical experience.
            Develop industry-relevant skills, work on real-world projects,
            and take your first step towards a successful technology career.
          </p>

        </div>

        {/* Internship Achievement Banner */}
        {/* <div className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-800 rounded-3xl p-8 md:p-10 mb-20 shadow-xl">

          <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">

            <div className="text-center md:text-left">

              <span className="text-blue-200 text-sm font-semibold uppercase tracking-widest">
                Our Internship Journey
              </span>

              <h3 className="text-3xl md:text-4xl font-extrabold text-white mt-3 mb-3">
                Successfully Completed 10 Batches!
              </h3>

              <p className="text-blue-100 max-w-2xl leading-relaxed">
                We are proud to have guided students through multiple
                internship batches, creating valuable learning experiences
                with practical training, project development, and mentor support.
              </p>

            </div>

            <div className="flex-shrink-0 text-center bg-white/10 border border-white/20 rounded-2xl px-10 py-6 backdrop-blur-sm">

              <GraduationCap className="w-10 h-10 text-blue-200 mx-auto mb-2" />

              <div className="text-5xl font-extrabold text-white">
                10+
              </div>

              <p className="text-blue-100 text-sm font-semibold mt-2">
                Batches Completed
              </p>

            </div>

          </div>
        </div> */}

        {/* Internship Modes */}
        <div className="mb-20">

          <div className="text-center mb-12">

            <span className="text-blue-600 text-sm font-bold uppercase tracking-widest">
              Choose Your Learning Style
            </span>

            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
              Flexible Internship Modes
            </h3>

            <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Learn with flexibility through online and offline internship
              programs designed to provide practical technical experience.
            </p>

          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {internshipModes.map(({ icon: Icon, title, subtitle, description, features, gradient }) => (
              <div
                key={title}
                className={`group relative overflow-hidden bg-gradient-to-br ${gradient} rounded-3xl p-8 md:p-9 border border-blue-100 shadow-md hover:shadow-2xl hover:-translate-y-2 hover:border-blue-300 transition-all duration-300`}
              >

                {/* Decorative Circle */}
                <div className="absolute -top-12 -right-12 w-40 h-40 bg-blue-200 rounded-full opacity-20 group-hover:opacity-50 transition-opacity" />

                <div className="relative z-10">

                  {/* Icon */}
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                    <Icon className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-300" />
                  </div>

                  <span className="text-blue-600 font-bold text-xs uppercase tracking-widest">
                    {subtitle}
                  </span>

                  <h4 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-2 mb-4 group-hover:text-blue-700 transition-colors">
                    {title}
                  </h4>

                  <p className="text-gray-600 text-sm leading-7 mb-7">
                    {description}
                  </p>

                  {/* Features */}
                  <div className="space-y-4">

                    {features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3">

                        <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                          <CheckCircle2 className="w-4 h-4 text-blue-600" />
                        </div>

                        <span className="text-gray-700 text-sm font-medium">
                          {feature}
                        </span>

                      </div>
                    ))}

                  </div>

                  <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mt-8 group-hover:w-24 transition-all duration-300" />

                </div>
              </div>
            ))}

          </div>
        </div>


<div className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-800 rounded-3xl px-7 py-14 md:py-16 text-center text-white shadow-xl">

          {/* Decorative Background */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl" />

          <div className="relative z-10">

            <GraduationCap className="w-12 h-12 mx-auto mb-5 text-blue-200" />

            <span className="text-blue-200 font-semibold text-sm uppercase tracking-widest">
              Our Promise
            </span>

            <h3 className="text-3xl md:text-4xl font-extrabold mt-3 mb-5">
              From Campus to Corporate
            </h3>

            <p className="text-blue-100 max-w-2xl mx-auto leading-relaxed text-base md:text-lg">
              We turn ideas into innovation, technology into solutions,
              and learners into industry-ready professionals.
              Together, let's build a smarter digital future.
            </p>

          </div>
        </div>
        

      </div>
    </section>
  );
}
