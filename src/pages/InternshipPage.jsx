import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { SEO } from '../components/SEO';
import { Briefcase, Users, FileCheck, Building, GraduationCap, CheckCircle } from 'lucide-react';

const InternshipPage = () => {
  return (
    <div className="bg-stone-50 min-h-screen">
      <SEO title="Internships & Placements | BHU Tourism Club" />
      
      <section className="bg-stone-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <Badge className="bg-primary text-white mb-6">Careers</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">“Building Professional Tourism Careers”</h1>
          <p className="text-xl text-stone-400 max-w-2xl mx-auto">Connecting students with the biggest names in the tourism and hospitality industry.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            <Card className="p-8 border-none shadow-sm bg-white">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Briefcase className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-6">Internship Opportunities</h2>
              <div className="space-y-4">
                {['Hotels & Resorts', 'Tour Operators', 'Hospitality Sector', 'Government Tourism Bodies'].map(item => (
                  <div key={item} className="flex items-center gap-3 text-stone-600">
                    <CheckCircle className="w-5 h-5 text-secondary" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-8 border-none shadow-sm bg-white">
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-6">
                <GraduationCap className="w-6 h-6 text-secondary" />
              </div>
              <h2 className="text-2xl font-bold mb-6">Placement Support</h2>
              <div className="space-y-4">
                {['Resume Building Workshops', 'Mock Interview Sessions', 'Communication Training', 'Industry Networking'].map(item => (
                  <div key={item} className="flex items-center gap-3 text-stone-600">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="text-center bg-white p-16 rounded-3xl border border-stone-100">
            <h2 className="text-3xl font-bold mb-8">Ready to Launch Your Career?</h2>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-12 h-14 rounded-xl font-bold">
              Apply for Internship
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InternshipPage;
