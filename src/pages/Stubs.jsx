import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { SEO } from '../components/SEO';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { 
  Trophy, 
  Target, 
  Users, 
  Lightbulb, 
  Globe, 
  ShieldCheck, 
  Accessibility, 
  Image as ImageIcon,
  UserPlus,
  Send
} from 'lucide-react';

// Common Page Header Component
const PageHeader = ({ badge, title, subtitle, variant = 'primary' }) => (
  <section className={`${variant === 'primary' ? 'bg-primary' : 'bg-secondary'} py-20 text-white`}>
    <div className="max-w-7xl mx-auto px-4 text-center">
      <Badge className="bg-white/10 text-white mb-6 uppercase tracking-widest text-[10px] font-bold">{badge}</Badge>
      <h1 className="text-4xl sm:text-5xl font-bold mb-6">{title}</h1>
      <p className="text-xl text-stone-100 max-w-2xl mx-auto opacity-90">{subtitle}</p>
    </div>
  </section>
);

// Events & Competitions
export const EventsPage = () => (
  <div className="bg-stone-50 min-h-screen">
    <SEO title="Events & Competitions | BHU Tourism Club" />
    <PageHeader badge="Events" title="National Tourism Events & Student Leadership" subtitle="Showcasing talent and leadership in the tourism domain." />
    <section className="py-20 max-w-7xl mx-auto px-4">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {['Tourism Championship', 'Heritage Quiz', 'Travel Photography', 'Startup Challenge'].map(event => (
          <Card key={event} className="p-8 hover:border-primary transition-all shadow-sm">
            <Trophy className="w-10 h-10 text-primary mb-6" />
            <h3 className="text-xl font-bold mb-2">{event}</h3>
            <p className="text-stone-500 text-sm">Annual flagship event by BHU Tourism Club.</p>
          </Card>
        ))}
      </div>
    </section>
  </div>
);

// Startup & Innovation
export const InnovationPage = () => (
  <div className="bg-stone-50 min-h-screen">
    <SEO title="Startup & Innovation | BHU Tourism Club" />
    <PageHeader badge="Innovation" title="Tourism Entrepreneurship & Innovation Hub" subtitle="Fostering the next generation of tourism startups." variant="secondary" />
    <section className="py-20 max-w-7xl mx-auto px-4">
      <div className="grid lg:grid-cols-3 gap-8">
        <Card className="p-10 lg:col-span-2">
          <h2 className="text-2xl font-bold mb-6">Innovation Areas</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {['Digital Tourism', 'AI in Tourism', 'Sustainable Tourism', 'Rural Tourism'].map(area => (
              <div key={area} className="flex items-center gap-3 p-4 bg-stone-50 rounded-xl border border-stone-100">
                <Lightbulb className="text-primary w-5 h-5" />
                <span className="font-semibold text-stone-700">{area}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-10 bg-primary text-white">
          <h2 className="text-2xl font-bold mb-6">Startup Support</h2>
          <ul className="space-y-4 opacity-90">
            <li>• Mentorship from industry experts</li>
            <li>• Networking with investors</li>
            <li>• Event management exposure</li>
            <li>• Business model validation</li>
          </ul>
        </Card>
      </div>
    </section>
  </div>
);

// RGSC & Regional Development
export const RGSCPage = () => (
  <div className="bg-stone-50 min-h-screen">
    <SEO title="RGSC & Regional Development | BHU Tourism Club" />
    <PageHeader badge="Regional" title="Regional Tourism Expansion & Small City Empowerment" subtitle="Believing in inclusive growth beyond main campuses." />
    <section className="py-20 max-w-7xl mx-auto px-4 text-center">
      <Card className="p-12 mb-12">
        <Globe className="w-16 h-16 text-primary mx-auto mb-8" />
        <h2 className="text-3xl font-bold mb-6">Rajiv Gandhi South Campus (RGSC)</h2>
        <p className="text-lg text-stone-600 max-w-3xl mx-auto">
          Our vision includes empowering regional campuses through tourism development, student opportunity expansion, and community tourism initiatives.
        </p>
      </Card>
    </section>
  </div>
);

// Inclusive Tourism
export const InclusiveTourismPage = () => (
  <div className="bg-stone-50 min-h-screen">
    <SEO title="Inclusive Tourism | BHU Tourism Club" />
    <PageHeader badge="Inclusivity" title="Equal Opportunities for Every Student" subtitle="Making tourism accessible and career-ready for all." variant="secondary" />
    <section className="py-20 max-w-7xl mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-12">
        <Card className="p-10">
          <Accessibility className="w-12 h-12 text-primary mb-6" />
          <h2 className="text-2xl font-bold mb-6">Support for Physically Challenged</h2>
          <ul className="space-y-4 text-stone-600">
            <li>• Accessible internships in hospitality</li>
            <li>• Digital tourism and remote job roles</li>
            <li>• Specialized skill development workshops</li>
          </ul>
        </Card>
        <Card className="p-10">
          <Users className="w-12 h-12 text-secondary mb-6" />
          <h2 className="text-2xl font-bold mb-6">Inclusive Career Support</h2>
          <ul className="space-y-4 text-stone-600">
            <li>• Personalized career counseling</li>
            <li>• Online tourism opportunities</li>
            <li>• Industry mentorship for all</li>
          </ul>
        </Card>
      </div>
    </section>
  </div>
);

// Gallery Page
export const GalleryPage = () => (
  <div className="bg-stone-50 min-h-screen">
    <SEO title="Media Gallery | BHU Tourism Club" />
    <PageHeader badge="Gallery" title="BHU Tourism Club Media Highlights" subtitle="Capturing moments of heritage, learning, and growth." />
    <section className="py-20 max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
        {[1,2,3,4,5,6].map(i => (
          <div key={i} className="aspect-square bg-stone-200 rounded-2xl overflow-hidden group">
            <div className="w-full h-full flex items-center justify-center bg-stone-100 group-hover:bg-primary/5 transition-colors">
              <ImageIcon className="w-10 h-10 text-stone-300 group-hover:text-primary transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

// Join Us Page
export const JoinPage = () => (
  <div className="bg-stone-50 min-h-screen">
    <SEO title="Join Us | BHU Tourism Club" />
    <PageHeader badge="Community" title="Become a Part of the Tourism Ecosystem" subtitle="Join the student-led leadership movement at BHU." variant="secondary" />
    <section className="py-20 max-w-3xl mx-auto px-4">
      <Card className="p-10">
        <h2 className="text-2xl font-bold mb-8">Membership Application</h2>
        <div className="space-y-6">
          <Link to="/submit" className="flex gap-4 p-4 border border-stone-100 rounded-xl hover:border-primary transition-colors cursor-pointer group">
            <UserPlus className="text-primary" />
            <div>
              <p className="font-bold group-hover:text-primary transition-colors">Student Membership</p>
              <p className="text-sm text-stone-500">For currently enrolled BHU students.</p>
            </div>
          </Link>
          <Link to="/submit" className="flex gap-4 p-4 border border-stone-100 rounded-xl hover:border-primary transition-colors cursor-pointer group">
            <ShieldCheck className="text-secondary" />
            <div>
              <p className="font-bold group-hover:text-secondary transition-colors">Campus Ambassador</p>
              <p className="text-sm text-stone-500">Lead the club initiatives in your department.</p>
            </div>
          </Link>
          <Link to="/submit">
            <Button className="w-full bg-primary hover:bg-primary/90 text-white h-14 rounded-xl font-bold text-lg mt-8">Apply Now</Button>
          </Link>
        </div>
      </Card>
    </section>
  </div>
);

// Collaboration Inquiry Page
export const CollaborationPage = () => (
  <div className="bg-stone-50 min-h-screen">
    <SEO title="Collaboration Inquiry | BHU Tourism Club" />
    <PageHeader badge="Partnerships" title="Collaborate with BHU Tourism Club" subtitle="Let's build the future of Indian heritage tourism together." variant="primary" />
    <section className="py-20 max-w-4xl mx-auto px-4">
      <Card className="p-10 md:p-16">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-secondary">
            <Send className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-bold">Inquiry Form</h2>
        </div>
        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-stone-700">Organization Name</label>
              <Input placeholder="e.g. Tourism Board, NGO, Startup" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-stone-700">Contact Person</label>
              <Input placeholder="Your full name" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-stone-700">Collaboration Type</label>
            <select className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 h-12 text-sm focus:ring-secondary">
              <option>Event Partnership</option>
              <option>Sponsorship</option>
              <option>Knowledge Exchange</option>
              <option>Other</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-stone-700">Message</label>
            <Textarea placeholder="How can we work together?" rows={5} />
          </div>
          <Button className="w-full bg-secondary text-white h-14 rounded-xl font-bold text-lg mt-4 shadow-xl shadow-secondary/20">Submit Inquiry</Button>
        </form>
      </Card>
    </section>
  </div>
);


