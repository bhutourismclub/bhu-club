import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { SEO } from '../components/SEO';
import { 
  BookOpen, 
  Users, 
  MapPin, 
  Briefcase, 
  CheckCircle2, 
  GraduationCap, 
  Building2,
  Calendar
} from 'lucide-react';

const EducationalTourismPage = () => {
  const activities = [
    { icon: Building2, text: 'BHU Campus Visits' },
    { icon: Users, text: 'Faculty Interaction' },
    { icon: MapPin, text: 'Heritage Walks' },
    { icon: GraduationCap, text: 'Career Counseling' },
    { icon: BookOpen, text: 'Research Exposure' },
  ];

  const benefits = [
    'University awareness and cultural exposure',
    'Deep understanding of career pathways',
    'Direct mentorship from university students',
    'Practical educational exposure outside classrooms',
  ];

  return (
    <div className="bg-stone-50 min-h-screen">
      <SEO 
        title="Educational Tourism | BHU Tourism Club"
        description="Career discovery through immersive university campus visits, faculty interactions, and heritage walks at BHU."
      />

      {/* Hero */}
      <section className="bg-secondary py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="bg-primary text-white mb-6 uppercase tracking-widest text-[10px] font-bold">Programs</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">“Career Discovery Through Educational Tourism”</h1>
          <p className="text-xl text-stone-200 max-w-2xl mx-auto">
            Inspiring the next generation through immersive academic and cultural experiences within the BHU ecosystem.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
            <div>
              <h2 className="text-3xl font-bold text-stone-900 mb-6">School & Student Tours</h2>
              <p className="text-lg text-stone-600 mb-8">
                We organize specialized educational tours tailored for Class 11th and 12th students, 
                as well as career guidance groups, to provide a firsthand look at university life and academic excellence.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activities.map((act, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-stone-100">
                    <act.icon className="w-5 h-5 text-primary" />
                    <span className="font-medium text-stone-700">{act.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="/assets/images/educational-tour.png" 
                alt="Educational Tour at BHU" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Benefits */}
          <div className="bg-white rounded-3xl p-12 shadow-sm border border-stone-100">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-stone-900 mb-12">Benefits of the Program</h2>
              <div className="grid sm:grid-cols-2 gap-6 text-left">
                {benefits.map((benefit, i) => (
                  <div key={i} className="flex gap-4 p-6 bg-stone-50 rounded-2xl border border-stone-100 group hover:border-primary transition-colors">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                    <p className="text-stone-700 font-medium">{benefit}</p>
                  </div>
                ))}
              </div>
              <div className="mt-16">
                <Button size="lg" className="bg-primary text-white hover:bg-primary/90 px-10 h-14 rounded-xl font-bold shadow-xl">
                  <Calendar className="mr-2 w-5 h-5" />
                  Book Educational Tour
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EducationalTourismPage;
