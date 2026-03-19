import React from 'react';
import { ShieldCheck, Zap, Headphones, CheckCircle2, Award, Users, Globe } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Happy Customers', value: '5,000+' },
    { label: 'Official Partners', value: '12+' },
    { label: 'Years Experience', value: '8+' },
    { label: 'Support Tickets', value: '10k+' },
  ];

  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="bg-blue-900 text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-800 rounded-full blur-3xl -mr-48 -mt-48 opacity-50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6">About LicenseProlk</h1>
          <p className="text-blue-100 text-xl max-w-2xl mx-auto leading-relaxed">
            Your premier destination for official, genuine software licenses in Sri Lanka. We bridge the gap between premium software and affordable pricing.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-xl border border-gray-50 text-center">
              <div className="text-3xl font-black text-blue-900 mb-2">{stat.value}</div>
              <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider">
            <Award size={18} />
            Our Mission
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-blue-900 leading-tight">
            Empowering Sri Lankan Businesses with Genuine Software
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Founded in 2018, LicenseProlk was born out of a simple need: to provide reliable, official software licenses to individuals and businesses across Sri Lanka without the complexity of international payments.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            We believe that every user deserves the security and stability of official software. That's why we work tirelessly to source the best deals on retail and volume licenses, passing the savings directly to you.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
            <div className="flex items-start gap-4">
              <div className="bg-green-50 p-2 rounded-lg text-green-600">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">100% Genuine</h4>
                <p className="text-sm text-gray-500">All keys are official and verifiable.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Instant Access</h4>
                <p className="text-sm text-gray-500">Digital delivery within minutes.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/seed/team/800/800" 
              alt="Our Team" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-12 -left-12 bg-white p-8 rounded-3xl shadow-2xl border border-gray-50 hidden md:block max-w-xs">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-blue-900 p-3 rounded-xl text-white">
                <Users size={24} />
              </div>
              <h4 className="font-bold text-gray-900">Dedicated Support</h4>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Our technical team is always ready to help you with activation and installation.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-blue-900 mb-4">Our Core Values</h2>
            <p className="text-gray-500 max-w-xl mx-auto">The principles that guide everything we do at LicenseProlk.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: 'Integrity', desc: 'We only sell official, legal licenses. No cracks, no hacks, no risks.' },
              { icon: Globe, title: 'Accessibility', desc: 'Making premium global software accessible to every Sri Lankan user.' },
              { icon: Headphones, title: 'Reliability', desc: 'We stand by every key we sell with a 100% activation guarantee.' },
            ].map((value, i) => (
              <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 hover:shadow-xl transition-all text-center">
                <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8 text-blue-600">
                  <value.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-500 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
