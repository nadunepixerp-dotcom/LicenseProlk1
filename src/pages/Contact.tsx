import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, Clock, Send, CheckCircle2 } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

const Contact = () => {
  const { settings } = useSettings();
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-blue-900 text-white py-24 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-black mb-6">Contact Us</h1>
          <p className="text-blue-100 text-xl max-w-2xl mx-auto">
            Have questions about a license? Need technical support? Our team is here to help.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Cards */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-50 space-y-8">
            <div className="flex items-start gap-6">
              <div className="bg-blue-50 p-4 rounded-2xl text-blue-600">
                <Phone size={28} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Call Us</h3>
                <a href={`tel:${settings?.contactPhone}`} className="text-lg font-black text-blue-600 hover:underline">
                  {settings?.contactPhone || 'Call Now'}
                </a>
                <p className="text-sm text-gray-400 mt-1">Mon - Sat, 9am - 6pm</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="bg-emerald-50 p-4 rounded-2xl text-emerald-600">
                <MessageCircle size={28} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">WhatsApp</h3>
                <a 
                  href={settings?.socialLinks?.whatsapp || '#'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-lg font-black text-emerald-600 hover:underline"
                >
                  Message Us
                </a>
                <p className="text-sm text-gray-400 mt-1">Instant response</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="bg-indigo-50 p-4 rounded-2xl text-indigo-600">
                <Mail size={28} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Email Us</h3>
                <a href={`mailto:${settings?.contactEmail}`} className="text-lg font-black text-indigo-600 hover:underline">
                  {settings?.contactEmail || 'Email Us'}
                </a>
                <p className="text-sm text-gray-400 mt-1">24h response time</p>
              </div>
            </div>

            <div className="pt-8 border-t border-gray-50">
              <div className="flex items-start gap-6">
                <div className="bg-gray-50 p-4 rounded-2xl text-gray-400">
                  <MapPin size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Office</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {settings?.contactAddress || 'Our Address'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-10 md:p-16 rounded-[2.5rem] shadow-xl border border-gray-50">
            <div className="mb-12">
              <h2 className="text-3xl font-black text-blue-900 mb-4">Send an Inquiry</h2>
              <p className="text-gray-500">Fill out the form below and we'll get back to you shortly.</p>
            </div>

            {submitted ? (
              <div className="bg-green-50 p-12 rounded-3xl text-center space-y-6 border border-green-100 animate-in zoom-in duration-500">
                <div className="bg-green-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-white shadow-xl">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-2xl font-black text-green-900">Message Sent!</h3>
                <p className="text-green-700 max-w-md mx-auto">Thank you for reaching out. One of our representatives will contact you very soon.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="text-green-600 font-bold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      required
                      className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      placeholder="+94 77 123 4567"
                    />
                  </div>
                </div>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Your Message</label>
                    <textarea
                      required
                      className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all h-[210px] resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 bg-blue-900 text-white px-8 py-5 rounded-2xl font-black text-lg hover:bg-blue-800 transition-all shadow-xl hover:shadow-2xl active:scale-95"
                  >
                    <Send size={20} />
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ / Info */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-blue-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-500">Quick answers to common inquiries.</p>
        </div>

        <div className="space-y-6">
          {[
            { q: 'How long does delivery take?', a: 'Once payment is confirmed, we deliver the license key via email or WhatsApp within 15-30 minutes.' },
            { q: 'Are these licenses official?', a: 'Yes, all our licenses are 100% genuine retail or volume licenses that can be verified with the software manufacturer.' },
            { q: 'What if the key doesn\'t work?', a: 'We provide a 100% activation guarantee. If you face any issues, our technical support team will assist you or provide a replacement.' },
          ].map((faq, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-3">
                <Clock className="text-blue-600" size={20} />
                {faq.q}
              </h3>
              <p className="text-gray-500 leading-relaxed pl-8">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Contact;
