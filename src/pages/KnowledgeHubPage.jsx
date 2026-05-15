import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { ArrowRight, BookOpen, Lightbulb, MapPin, Users, Target, TrendingUp, Brain, DollarSign, AlertTriangle, Rocket, Laptop } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { pillarPages, pillarPagesPart2 } from '../data/mock';
import { contentAPI } from '../lib/api';

const iconMap = {
  Lightbulb: Lightbulb,
  MapPin: MapPin,
  Users: Users,
  Building: Target,
  Brain: Brain,
  DollarSign: DollarSign,
  TrendingUp: TrendingUp,
  Laptop: Laptop,
  AlertTriangle: AlertTriangle,
  Rocket: Rocket,
};

const KnowledgeHubPage = () => {
  const [firestoreArticles, setFirestoreArticles] = useState([]);

  useEffect(() => {
    const loadArticles = async () => {
      try {
        const res = await contentAPI.list('knowledge');
        const published = (res.data || []).filter(a => a.status === 'published');
        setFirestoreArticles(published);
      } catch (err) {
        console.error('Failed to load knowledge articles:', err);
      }
    };
    loadArticles();
  }, []);

  const allPillarPages = [...pillarPages, ...pillarPagesPart2];

  return (
    <>
      <SEO
        pageKey="knowledge"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Knowledge Hub', path: '/knowledge' }
        ]}
      />
      {/* Hero Section */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-stone-200 mb-6 shadow-sm">
              <BookOpen className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-secondary">Tourism Knowledge Hub Resources</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-900 mb-6">
              Tourism Knowledge Hub
            </h1>
            <p className="text-lg text-stone-600 leading-relaxed">
              Your complete resource library for building and growing a successful career in tourism.
              From heritage basics to leadership strategies — everything members need in one place.
            </p>
          </div>
        </div>
      </section>

      {/* Topics Grid */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allPillarPages.map((pillar, index) => {
              const IconComponent = iconMap[pillar.icon] || BookOpen;
              return (
                <Card
                  key={pillar.id}
                  className="group hover:scale-105 transition-transform duration-300 border-stone-200 bg-white h-full shadow-sm hover:shadow-xl"
                >
                  <CardHeader className="pb-4">
                    <div className="w-14 h-14 rounded-xl bg-stone-50 flex items-center justify-center mb-4 group-hover:bg-secondary transition-colors">
                      <IconComponent className="w-7 h-7 text-secondary group-hover:text-white transition-colors" />
                    </div>
                    <CardTitle className="text-xl text-stone-900 group-hover:text-secondary transition-colors">
                      <Link to={`/knowledge/${pillar.id}`}>
                        {pillar.title}
                      </Link>
                    </CardTitle>
                    <CardDescription className="text-stone-500">
                      {pillar.subtitle}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col flex-1">
                    <p className="text-sm text-stone-600 mb-6 flex-1">
                      {pillar.description}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                      <span className="text-xs text-stone-400">
                        {pillar.content.sections.length} sections
                      </span>
                      <Link
                        to={`/knowledge/${pillar.id}`}
                        className="inline-flex items-center text-sm font-medium text-secondary hover:text-secondary transition-colors"
                      >
                        Read Article
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Firestore-created articles */}
          {firestoreArticles.length > 0 && (
            <>
              <div className="mt-12 mb-8 text-center">
                <h2 className="text-2xl font-bold text-stone-900">More Articles</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {firestoreArticles.map((article) => (
                  <Card
                    key={article.id}
                    className="group hover:scale-105 transition-transform duration-300 border-stone-200 bg-white h-full shadow-sm hover:shadow-xl"
                  >
                    <CardHeader className="pb-4">
                      {article.featured_image && (
                        <img src={article.featured_image} alt={article.title} className="w-full h-40 object-cover rounded-lg mb-4" />
                      )}
                      <CardTitle className="text-xl text-stone-900 group-hover:text-secondary transition-colors">
                        <Link to={`/knowledge/${article.slug}`}>{article.title}</Link>
                      </CardTitle>
                      <CardDescription className="text-stone-500">
                        {article.excerpt || article.seo_description || ''}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col flex-1">
                      <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                        <span className="text-xs text-stone-400">Article</span>
                        <Link
                          to={`/knowledge/${article.slug}`}
                          className="inline-flex items-center text-sm font-medium text-secondary hover:text-secondary transition-colors"
                        >
                          Read Article
                          <ArrowRight className="ml-1 h-4 w-4" />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Learning Path Suggestion */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Start Your Tourism Journey
              </h2>
              <p className="text-primary">
                New to the tourism ecosystem? Follow this recommended path to build your foundation
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { num: 1, title: "What is Heritage Tourism", href: "/knowledge/what-is-tourism" },
                { num: 2, title: "Tourism Leadership Mindset", href: "/knowledge/leadership-mindset" },
                { num: 3, title: "Cultural Ecosystems", href: "/knowledge/cultural-ecosystems" },
                { num: 4, title: "Ethics & Preservation", href: "/knowledge/ethics-preservation" },
              ].map((step) => (
                <Link
                  key={step.num}
                  to={step.href}
                  className="group p-4 rounded-xl bg-secondary/50 border border-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                      <span className="text-secondary font-bold text-sm">{step.num}</span>
                    </div>
                    <div>
                      <p className="text-stone-50 font-medium text-sm group-hover:text-white transition-colors">
                        {step.title}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mb-4">
              Looking for Practical Guidance?
            </h2>
            <p className="text-stone-600 mb-8">
              Explore our practical guides and FAQs for actionable frameworks and answers to common questions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/resources/guides">
                <Button
                  className="bg-secondary hover:bg-secondary text-white min-w-[180px]"
                >
                  View Practical Guides
                </Button>
              </Link>
              <Link to="/resources/faqs">
                <Button
                  className="bg-transparent border border-secondary text-secondary hover:bg-secondary hover:text-white min-w-[180px] transition-colors"
                >
                  Browse FAQs
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default KnowledgeHubPage;
