import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { SEO } from '../components/SEO';
import { MapPin, Camera, Image, Palette, Compass, Landmark } from 'lucide-react';

const HeritageTourismPage = () => {
  const walks = [
    { title: 'Kashi Heritage Walk', description: 'Explore the narrow lanes and ancient stories of Varanasi.' },
    { title: 'Temple Tours', description: 'A spiritual journey through the iconic temples of BHU and Kashi.' },
    { title: 'Ghat Exploration', description: 'Documentation and exploration of the historic ghats of Ganga.' },
    { title: 'Panchkoshi Yatra Awareness', description: 'Promoting awareness of the sacred circumambulation path.' },
  ];

  return (
    <div className="bg-stone-50 min-h-screen">
      <SEO 
        title="Heritage & Cultural Tourism | BHU Tourism Club"
        description="Experience the spiritual and cultural heritage of Kashi through heritage walks, temple tours, and ghat exploration."
      />

      <section className="bg-primary py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="bg-white/10 text-white mb-6 uppercase tracking-widest text-[10px] font-bold">Experience</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">“Experience the Spiritual & Cultural Heritage of Kashi”</h1>
          <p className="text-xl text-stone-100 max-w-2xl mx-auto opacity-90">
            Preserving and promoting the timeless traditions and architectural marvels of Banaras.
          </p>
        </div>
      </section>
      
      {/* Visual Break / Image Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 mb-10">
        <div className="aspect-[21/9] rounded-[2rem] overflow-hidden shadow-2xl">
          <img src="/assets/images/heritage-walk.png" alt="Heritage Walk at Kashi Ghats" className="w-full h-full object-cover" />
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-stone-900 mb-12 flex items-center gap-3">
              <Landmark className="text-primary w-8 h-8" />
              Heritage Walks
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {walks.map((walk, i) => (
                <Card key={i} className="group hover:border-primary transition-all shadow-sm">
                  <CardContent className="p-8">
                    <MapPin className="w-8 h-8 text-secondary mb-6" />
                    <h3 className="text-xl font-bold mb-4">{walk.title}</h3>
                    <p className="text-stone-600 text-sm leading-relaxed">{walk.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            <div className="bg-white p-12 rounded-3xl shadow-sm border border-stone-100">
              <Palette className="w-12 h-12 text-primary mb-6" />
              <h2 className="text-3xl font-bold text-stone-900 mb-6">Cultural Activities</h2>
              <ul className="space-y-4 text-stone-600">
                <li className="flex items-center gap-3"><Compass className="w-4 h-4 text-primary" /> Banarasi art promotion and workshops</li>
                <li className="flex items-center gap-3"><Compass className="w-4 h-4 text-primary" /> Local artisan collaborations and fairs</li>
                <li className="flex items-center gap-3"><Compass className="w-4 h-4 text-primary" /> Cultural documentation and research</li>
              </ul>
            </div>
            <div className="bg-white p-12 rounded-3xl shadow-sm border border-stone-100">
              <Camera className="w-12 h-12 text-secondary mb-6" />
              <h2 className="text-3xl font-bold text-stone-900 mb-6">Tourism Photography</h2>
              <p className="text-stone-600 mb-8">
                Join our student photography gallery to showcase the visual splendor of BHU and Varanasi.
              </p>
              <Button variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-white">
                View Student Gallery <Image className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeritageTourismPage;
