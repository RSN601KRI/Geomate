import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Search, Heart, Zap, Shield, Globe, ArrowRight, Star } from 'lucide-react';

export const HomePage: React.FC = () => {
  const features = [
    {
      icon: Search,
      title: 'Smart Discovery',
      description: 'Find exactly what you need with intelligent location-based search'
    },
    {
      icon: Zap,
      title: 'Real-time Updates',
      description: 'Get live information about hours, availability, and ratings'
    },
    {
      icon: Heart,
      title: 'Personal Favorites',
      description: 'Save and organize your favorite places for quick access'
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your location data stays secure and is never stored permanently'
    }
  ];

  const stats = [
    { number: '10M+', label: 'Places Discovered' },
    { number: '500K+', label: 'Happy Users' },
    { number: '50+', label: 'Cities Covered' },
    { number: '4.9', label: 'User Rating', icon: Star }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-gray-700">Live location discovery</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Discover
              </span>
              <br />
              <span className="text-gray-900">Amazing Places</span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                Near You
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Your intelligent companion for finding the perfect coffee shop, restaurant, 
              or any place that matters to you. Powered by real-time location intelligence.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              to="/discover"
              className="group bg-gradient-to-r from-violet-500 to-purple-500 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:from-violet-600 hover:to-purple-600 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <Search className="w-5 h-5" />
              Start Discovering
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            
            <button className="bg-white/80 backdrop-blur-sm border border-white/20 text-gray-700 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white/90 transition-all duration-200 transform hover:scale-105">
              Learn More
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center gap-1 mb-2">
                  <span className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                    {stat.number}
                  </span>
                  {stat.icon && <stat.icon className="w-6 h-6 text-yellow-500 fill-current" />}
                </div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose NearbySpots?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We've built the most intelligent and user-friendly way to discover places around you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group">
                <div className="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl p-6 h-full hover:bg-white/80 transition-all duration-200 transform hover:-translate-y-2 hover:shadow-xl">
                  <div className="w-12 h-12 bg-gradient-to-r from-violet-500 to-purple-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-gradient-to-r from-violet-500 to-purple-500 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10">
              <MapPin className="w-16 h-16 mx-auto mb-6 opacity-90" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Explore?
              </h2>
              <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                Join thousands of users who have already discovered their new favorite places
              </p>
              <Link
                to="/discover"
                className="inline-flex items-center gap-2 bg-white text-violet-600 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                <Search className="w-5 h-5" />
                Start Your Journey
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};