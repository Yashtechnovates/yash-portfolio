
import { useState } from 'react';
import {
  Mail,
  Phone,
  Send,
  MessageCircle,
  CheckCircle2
} from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  phone: string;
  project: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    project: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    const message = `
Hello, I am interested in your services.

Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Project Type: ${form.project}
Message: ${form.message}
`;

    const encodedMessage = encodeURIComponent(message);

    const whatsappURL = `https://wa.me/919363020397?text=${encodedMessage}`;

    window.open(whatsappURL, '_blank', 'noopener,noreferrer');

    setLoading(false);
  };

  const inputClass =
    'w-full bg-[#F8FAFC] border border-blue-100 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all';

  return (
    <section
      id="contact"
      className="py-16 md:py-20 bg-[#EFF6FF]"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">

          <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">
            Get In Touch
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-3 mb-4">
            Let's Build Your Website
          </h2>

          <div className="w-16 h-1 bg-blue-600 rounded-full mx-auto mb-6" />

          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            Have a project in mind? Let's discuss and bring your idea to life.
          </p>

        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-10">

          {/* Left Contact Information */}
          <div className="lg:col-span-2 space-y-6">

            {/* WhatsApp Contact Card */}
            <div className="bg-white rounded-2xl p-6 border border-blue-100 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow">

              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-green-600" />
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                  WhatsApp
                </p>

                <a
                  href="https://wa.me/919363020397"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-900 font-semibold hover:text-green-600 transition-colors"
                >
                  +91 9363020397
                </a>
              </div>

            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/919363020397?text=Hello%2C%20I%20found%20your%20portfolio%20and%20want%20to%20discuss%20a%20project"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-2xl transition-all duration-300 shadow-lg shadow-green-200 hover:-translate-y-1"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>

            {/* Quick Response Card */}
            <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">

              <div className="flex items-center gap-3 mb-3">

                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                </div>

                <span className="font-semibold text-gray-900 text-sm">
                  Quick Response
                </span>

              </div>

              <p className="text-gray-600 text-sm leading-relaxed">
                We typically respond within 2–4 hours during business hours.
                Drop a message and we'll get back to you soon.
              </p>

            </div>

            {/* Services Information */}
            <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">

              <h3 className="font-bold text-gray-900 mb-3">
                How We Can Help
              </h3>

              <ul className="space-y-3 text-sm text-gray-600">

                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  Business Website Development
                </li>

                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  Custom Web Applications
                </li>

                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  UI/UX Design Solutions
                </li>

                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  AI & Machine Learning Projects
                </li>

                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  Internship Enquiry
                </li>

              </ul>

            </div>

          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-3 bg-white rounded-2xl border border-blue-100 shadow-sm p-6 md:p-8">

            {submitted ? (

              <div className="h-full flex flex-col items-center justify-center text-center py-12">

                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>

                <h3 className="text-2xl font-extrabold text-gray-900 mb-2">
                  Message Sent!
                </h3>

                <p className="text-gray-500 mb-6">
                  Thanks for reaching out. We'll get back to you soon.
                </p>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: '',
                      email: '',
                      phone: '',
                      project: '',
                      message: ''
                    });
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
                >
                  Send Another Message
                </button>

              </div>

            ) : (

              <>
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Send Us a Message
                </h3>

                <form onSubmit={handleSubmit} className="space-y-5">

                  {/* Name and Email */}
                  <div className="grid sm:grid-cols-2 gap-5">

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                        Your Name *
                      </label>

                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                        Email Address *
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className={inputClass}
                      />
                    </div>

                  </div>

                  {/* Phone and Project */}
                  <div className="grid sm:grid-cols-2 gap-5">

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                        Phone Number
                      </label>

                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                        Project Type
                      </label>

                      <select
                        name="project"
                        value={form.project}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="">Select a service</option>
                        <option value="basic">
                          Basic Website – ₹15,000+
                        </option>
                        <option value="business">
                          Business Website – ₹20,000+
                        </option>
                        <option value="advanced">
                          Advanced / Web App – ₹25,000+
                        </option>
                        <option value="custom">
                          Custom Requirement
                        </option>
                      </select>
                    </div>

                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                      Tell Us About Your Project *
                    </label>

                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Describe your project idea, goals, and any specific requirements..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg shadow-blue-200 hover:shadow-blue-300 hover:-translate-y-0.5"
                  >

                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Contact Us Now
                      </>
                    )}

                  </button>

                </form>
              </>

            )}

          </div>

        </div>

      </div>
    </section>
  );
}
