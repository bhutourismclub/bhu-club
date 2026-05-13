import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { SEO } from '../components/SEO';
import { Target, Eye, Users, Lightbulb, GraduationCap, Globe, ShieldCheck } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="bg-stone-50 min-h-screen">
      <SEO title="About Us | BHU Tourism Club" description="Learn about the BHU Tourism Club mission, vision, and values." />
      
      {/* Hero */}
      <section className="bg-secondary py-20 text-white text-center">
        <div className="max-w-7xl mx-auto px-4">
          <Badge className="bg-primary text-white mb-6 uppercase tracking-widest text-[10px] font-bold">BHU Tourism Club</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">“Leading the Future of Indian Tourism”</h1>
          <p className="text-xl text-stone-200 max-w-2xl mx-auto">A student-driven platform focused on education, exposure, and innovation.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h2 className="text-3xl font-bold text-stone-900 mb-8">Who We Are</h2>
              <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                The BHU Tourism Club is a student-driven platform established at Banaras Hindu University. 
                Our focus is on tourism education, practical industry exposure, cultural promotion, and 
                startup development.
              </p>
              <p className="text-lg text-stone-600 mb-8 leading-relaxed">
                We believe in creating inclusive opportunities for all students while promoting the 
                unique cultural and educational identity of BHU and the holy city of Varanasi.
              </p>
            </div>
            <Card className="p-12 bg-white shadow-sm border-none">
              <h3 className="text-2xl font-bold text-primary mb-8">Why BHU Tourism Club?</h3>
              <ul className="space-y-4">
                {[
                  'Student-driven initiatives with real-world impact',
                  'Unmatched industry exposure and networking',
                  'Holistic skill development for tourism careers',
                  'Focus on tourism innovation and startup mentorship',
                  'Commitment to heritage preservation'
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 items-start text-stone-700 font-medium">
                    <ShieldCheck className="text-secondary w-5 h-5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-24">
            <Card className="p-10 bg-white border-none shadow-sm">
              <Target className="w-12 h-12 text-primary mb-6" />
              <h2 className="text-2xl font-bold mb-6">Our Mission</h2>
              <ul className="space-y-3 text-stone-600">
                <li>• Promote tourism education through practice</li>
                <li>• Build strong industry-academia connections</li>
                <li>• Create diverse student opportunities</li>
                <li>• Develop future-ready tourism leadership</li>
              </ul>
            </Card>
            <Card className="p-10 bg-white border-none shadow-sm">
              <Eye className="w-12 h-12 text-secondary mb-6" />
              <h2 className="text-2xl font-bold mb-6">Our Vision</h2>
              <p className="text-lg text-stone-600 leading-relaxed">
                “To establish BHU as India’s leading university tourism ecosystem and a global center for tourism innovation.”
              </p>
            </Card>
          </div>

          {/* Values */}
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-12">Our Core Values</h2>
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { label: 'Leadership', icon: Users },
                { label: 'Inclusivity', icon: Globe },
                { label: 'Innovation', icon: Lightbulb },
                { label: 'Cultural Preservation', icon: Target },
                { label: 'Growth', icon: GraduationCap }
              ].map((value, i) => (
                <div key={i} className="p-8 bg-white rounded-2xl shadow-sm border border-stone-100 flex flex-col items-center">
                  <value.icon className="w-8 h-8 text-primary mb-4" />
                  <span className="font-bold text-stone-800 text-sm uppercase tracking-wide">{value.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
