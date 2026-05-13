import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { postAPI, profileAPI, listingAPI } from '../lib/api';
import { SEO } from '../components/SEO';
import {
  ArrowRight,
  Users,
  Building2,
  FileText,
  BookOpen,
  Rocket,
  Target,
  TrendingUp,
  MapPin,
  ChevronRight,
  Lightbulb,
  Heart,
  Globe,
  Camera,
  Calendar,
  Phone,
  Briefcase,
  Plus
} from 'lucide-react';

const Home = () => {
  const [featuredPosts, setFeaturedPosts] = useState([]);
  const [featuredEntrepreneurs, setFeaturedEntrepreneurs] = useState([]);
  const [featuredListings, setFeaturedListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [postsRes, profilesRes, listingsRes] = await Promise.all([
          postAPI.list({ status: 'published', limit: 3 }).catch(() => ({ data: [] })),
          profileAPI.list({ is_featured: true, status: 'published', limit: 4 }).catch(() => ({ data: [] })),
          listingAPI.list({ is_featured: true, status: 'published', limit: 4 }).catch(() => ({ data: [] }))
        ]);
        
        setFeaturedPosts(postsRes.data || []);
        setFeaturedEntrepreneurs(profilesRes.data || []);
        setFeaturedListings(listingsRes.data || []);
      } catch (error) {
        console.error('Error loading homepage data:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const quickFeatures = [
    {
      icon: BookOpen,
      title: 'Educational Tourism',
      description: 'Career discovery through immersive university campus visits and interactions.',
      link: '/educational-tourism'
    },
    {
      icon: MapPin,
      title: 'Heritage Walks',
      description: 'Experience the spiritual and cultural legacy of Kashi and BHU.',
      link: '/heritage-tourism'
    },
    {
      icon: Briefcase,
      title: 'Internships',
      description: 'Building professional tourism careers through industry-backed placements.',
      link: '/internships-placements'
    },
    {
      icon: Lightbulb,
      title: 'Startup Ecosystem',
      description: 'Fostering innovation and entrepreneurship in the tourism sector.',
      link: '/innovation'
    },
    {
      icon: Heart,
      title: 'Inclusive Tourism',
      description: 'Equal opportunities and accessible tourism for every student.',
      link: '/inclusive-tourism'
    },
    {
      icon: Globe,
      title: 'RGSC Development',
      description: 'Regional tourism expansion and regional campus empowerment.',
      link: '/rgsc'
    }
  ];

  return (
    <div className="bg-stone-50" data-testid="home-page">
      <SEO 
        title="BHU Tourism Club | Building Tourism Leadership"
        description="Official platform of BHU Tourism Club - promoting educational tourism, heritage, innovation, and student entrepreneurship at Banaras Hindu University."
      />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/bhu-hero.png" 
            alt="BHU Campus" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <Badge className="bg-primary text-white mb-6 px-4 py-1.5 animate-fade-in uppercase tracking-widest text-[10px] font-bold">
              Banaras Hindu University
            </Badge>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-8 leading-[1.1] animate-slide-up">
              Building Tourism <span className="text-primary">Leadership</span> Through Innovation & Heritage
            </h1>
            <p className="text-xl text-stone-100 mb-10 max-w-2xl leading-relaxed animate-slide-up delay-100">
              A student-led ecosystem promoting educational tourism, cultural heritage, 
              startup development, and inclusive career opportunities for the next generation of tourism leaders.
            </p>
            <div className="flex flex-wrap gap-4 animate-slide-up delay-200">
              <Link to="/join">
                <Button size="lg" className="bg-primary text-white hover:bg-primary/90 px-8 h-14 rounded-xl font-bold shadow-2xl">
                  Join the Club
                </Button>
              </Link>
              <Link to="/educational-tourism">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 h-14 rounded-xl font-bold">
                  Explore Programs
                </Button>
              </Link>
            </div>
            
            {/* Quick Link Buttons Row */}
            <div className="flex flex-wrap gap-3 mt-12 animate-fade-in delay-300">
              {[
                { label: 'Internships', path: '/internships-placements', icon: Briefcase },
                { label: 'Upcoming Events', path: '/events', icon: Calendar },
                { label: 'Contact Us', path: '/contact', icon: Phone }
              ].map((btn) => (
                <Link key={btn.label} to={btn.path}>
                  <Button variant="ghost" size="sm" className="text-stone-200 hover:text-white hover:bg-white/10 gap-2 border border-white/20">
                    <btn.icon className="w-4 h-4" />
                    {btn.label}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Short Intro */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
              <Badge className="bg-secondary/10 text-secondary mb-6">About the Club</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-8 leading-tight">
                Empowering Students through Tourism & Innovation
              </h2>
              <p className="text-lg text-stone-600 mb-8 leading-relaxed">
                The BHU Tourism Club is a student-driven platform focused on tourism education, 
                practical exposure, cultural promotion, and inclusive opportunities. We bridge the gap 
                between academic learning and industry leadership.
              </p>
              <Link to="/about">
                <Button variant="link" className="text-secondary p-0 h-auto font-bold text-lg group">
                  Learn more about our mission 
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-8">
                <div className="aspect-[4/5] rounded-2xl bg-stone-100 overflow-hidden shadow-lg">
                  <img src="/assets/images/bhu-innovation.png" alt="Innovation" className="w-full h-full object-cover" />
                </div>
                <div className="p-6 bg-primary rounded-2xl text-white">
                  <h4 className="text-2xl font-bold mb-1">100%</h4>
                  <p className="text-xs opacity-90">Student Led Ecosystem</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="p-6 bg-secondary rounded-2xl text-white">
                  <Camera className="w-8 h-8 mb-4" />
                  <p className="font-semibold">Capturing Heritage</p>
                </div>
                <div className="aspect-[4/5] rounded-2xl bg-stone-100 overflow-hidden shadow-lg">
                  <img src="/assets/images/bhu-students.png" alt="Students" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Features Section */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <Badge className="bg-primary/10 text-primary mb-4 uppercase tracking-widest text-[10px] font-bold">Our Impact Areas</Badge>
          <h2 className="text-3xl sm:text-5xl font-bold text-stone-900 mb-6">Explore Our Initiatives</h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            From heritage documentation to startup mentorship, discover how we are transforming the tourism landscape.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {quickFeatures.map((feature, index) => (
              <Link key={index} to={feature.link}>
                <Card className="border-none shadow-sm hover:shadow-xl transition-all duration-300 group bg-white h-full overflow-hidden">
                  <CardContent className="p-10">
                    <div className="w-16 h-16 bg-stone-50 rounded-2xl mb-8 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                      <feature.icon className="w-8 h-8 text-secondary group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-2xl font-bold text-stone-900 mb-4 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-stone-600 leading-relaxed mb-6">
                      {feature.description}
                    </p>
                    <div className="flex items-center text-primary font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                      Learn More <ArrowRight className="ml-2 w-5 h-5" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Entrepreneurs */}
      {featuredEntrepreneurs.length > 0 && (
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-16">
              <div>
                <Badge className="bg-primary/10 text-primary mb-4 uppercase tracking-widest text-[10px] font-bold">Community</Badge>
                <h2 className="text-3xl sm:text-4xl font-bold text-stone-900">Meet Our Members</h2>
              </div>
              <Link to="/entrepreneurs" className="hidden sm:flex items-center gap-2 text-secondary hover:text-primary font-bold transition-colors">
                View All <ChevronRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredEntrepreneurs.map((entrepreneur) => (
                <Link key={entrepreneur.id} to={`/entrepreneurs/${entrepreneur.slug}`}>
                  <Card className="border-none shadow-sm hover:shadow-xl transition-all duration-300 h-full bg-stone-50/50 group">
                    <CardContent className="p-8">
                      <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-6 flex items-center justify-center overflow-hidden border-4 border-white shadow-md group-hover:scale-105 transition-transform">
                        {entrepreneur.photo ? (
                          <img 
                            src={entrepreneur.photo} 
                            alt={entrepreneur.photo_alt || entrepreneur.name} 
                            loading="lazy"
                            className="w-full h-full object-cover" 
                          />
                        ) : (
                          <span className="text-3xl font-bold text-primary">
                            {entrepreneur.name?.charAt(0)}
                          </span>
                        )}
                      </div>
                      <div className="text-center">
                        <h3 className="font-bold text-lg text-stone-900 group-hover:text-primary transition-colors">{entrepreneur.name}</h3>
                        {entrepreneur.role_title && (
                          <p className="text-sm text-stone-500 mt-2 font-medium">
                            {entrepreneur.role_title}
                          </p>
                        )}
                        {entrepreneur.industry && (
                          <Badge variant="outline" className="mt-4 text-[10px] uppercase border-primary/20 text-primary">
                            {entrepreneur.industry}
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Directory */}
      {featuredListings.length > 0 && (
        <section className="py-24 bg-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-16">
              <div>
                <Badge className="bg-secondary/10 text-secondary mb-4 uppercase tracking-widest text-[10px] font-bold">Directory</Badge>
                <h2 className="text-3xl sm:text-4xl font-bold text-stone-900">Tourism Partners</h2>
              </div>
              <Link to="/directory" className="hidden sm:flex items-center gap-2 text-primary hover:text-secondary font-bold transition-colors">
                Explore Directory <ChevronRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredListings.map((listing) => (
                <Link key={listing.id} to={`/directory/${listing.slug}`}>
                  <Card className="border-none shadow-sm hover:shadow-xl transition-all duration-300 h-full bg-white group">
                    <CardContent className="p-8">
                      <div className="flex items-start gap-5">
                        <div className="w-16 h-16 bg-stone-100 rounded-2xl flex items-center justify-center flex-shrink-0 overflow-hidden group-hover:bg-primary/5 transition-colors">
                          {listing.logo ? (
                            <img 
                              src={listing.logo} 
                              alt={listing.logo_alt || listing.business_name} 
                              className="w-full h-full object-cover" 
                            />
                          ) : (
                            <Building2 className="w-8 h-8 text-stone-300 group-hover:text-primary transition-colors" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-stone-900 truncate group-hover:text-primary transition-colors">{listing.business_name}</h3>
                          <p className="text-xs text-stone-500 mt-1 uppercase tracking-wider font-bold">
                            {listing.listing_type_name || 'Partner'}
                          </p>
                          {listing.city && (
                            <p className="text-[10px] text-stone-400 mt-2 flex items-center gap-1 font-bold">
                              <MapPin className="w-3 h-3 text-primary" />
                              {listing.city}
                            </p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Blog Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-16">
              <div>
                <Badge className="bg-primary/10 text-primary mb-4">Latest Insights</Badge>
                <h2 className="text-3xl sm:text-4xl font-bold text-stone-900">Tourism Blog & Research</h2>
              </div>
              <Link to="/blog" className="hidden sm:flex items-center gap-2 text-secondary hover:text-primary font-bold transition-colors">
                Read All Articles <ChevronRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {featuredPosts.map((post) => (
                <Link key={post.id} to={`/blog/${post.slug}`}>
                  <Card className="h-full overflow-hidden border-none shadow-sm hover:shadow-lg transition-all duration-300 group bg-stone-50/50">
                    <div className="aspect-[16/10] bg-stone-200 overflow-hidden">
                      {post.featured_image ? (
                        <img
                          src={post.featured_image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-primary/5">
                          <Camera className="w-12 h-12 text-primary/20" />
                        </div>
                      )}
                    </div>
                    <CardContent className="p-8">
                      <div className="flex items-center gap-2 mb-4">
                        <Badge variant="outline" className="text-[10px] uppercase font-bold text-primary border-primary/20">
                          {post.category_name || 'Tourism'}
                        </Badge>
                        <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">5 Min Read</span>
                      </div>
                      <h3 className="text-xl font-bold text-stone-900 mb-4 line-clamp-2 group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-stone-600 text-sm line-clamp-3 mb-6 leading-relaxed">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center text-primary font-bold text-sm group-hover:translate-x-1 transition-transform">
                        Read More <ArrowRight className="ml-2 w-4 h-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer CTA */}
      <section className="py-24 bg-stone-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl sm:text-5xl font-bold mb-8">Ready to Start Your Tourism Journey?</h2>
          <p className="text-xl text-stone-400 mb-12 max-w-2xl mx-auto">
            Join the BHU Tourism Club today and gain access to internships, networking events, and leadership programs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/join">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90 px-10 h-14 rounded-xl font-bold text-lg">
                Become a Member
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 px-10 h-14 rounded-xl font-bold">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
