import React, { useEffect, useState } from 'react';
import { ArrowRight, Play, Shield, Zap, Code2, Cpu, Database, Globe2 } from 'lucide-react';
import ThreeScene from './ThreeScene';

const Hero: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentText, setCurrentText] = useState(0);

  const heroTexts = [
    "Transform Your Digital Reality",
    "Architect Tomorrow's Solutions",
    "Code Beyond Boundaries",
    "Enter The Matrix of Innovation"
  ];

  useEffect(() => {
    setIsLoaded(true);
    
    // Cycle through hero texts
    const textInterval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % heroTexts.length);
    }, 4000);

    return () => clearInterval(textInterval);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToServices = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced 3D Background */}
      <ThreeScene className="absolute inset-0 w-full h-full" />
      
      {/* Dynamic Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-black/60 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/70"></div>
      
      {/* Animated Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-10" 
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,65,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,65,0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          animation: 'gridMove 20s linear infinite'
        }}
      />

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-green-400 rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className={`space-y-8 transition-all duration-2000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Dynamic Badge */}
          <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-green-500/20 to-cyan-500/20 backdrop-blur-xl border border-green-400/40 rounded-full px-8 py-3 shadow-2xl shadow-green-500/20">
          <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-xl border border-purple-400/40 rounded-full px-8 py-3 shadow-2xl shadow-purple-500/20">
            <div className="relative">
              <Cpu className="w-5 h-5 text-purple-400" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-purple-500 rounded-full animate-ping"></div>
            </div>
            <span className="text-purple-400 font-semibold">Next-Generation Software Solutions</span>
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
          </div>
          </div>

          {/* Dynamic Main Heading */}
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white leading-none tracking-tight">
              <span className="block bg-gradient-to-r from-purple-400 via-blue-400 to-purple-500 bg-clip-text text-transparent animate-pulse">
                Welcome to
              </span>
              <span className="block text-white mt-2">The</span>
              <span className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent relative">
                Matrix
                <div className="absolute -inset-2 bg-gradient-to-r from-purple-400/20 to-blue-400/20 blur-xl -z-10 animate-pulse"></div>
              </span>
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-blue-500 bg-clip-text text-transparent">
                Solutions
              </span>
            </h1>

            {/* Dynamic Subtitle */}
            <div className="h-16 flex items-center justify-center">
              <p className="text-2xl md:text-3xl text-gray-300 max-w-4xl mx-auto font-light transition-all duration-1000">
                {heroTexts[currentText]}
              </p>
            </div>
          </div>

          {/* Enhanced Stats with Icons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 max-w-4xl mx-auto">
            <div className="group bg-black/30 backdrop-blur-xl border border-purple-400/30 rounded-2xl p-8 hover:border-purple-400 hover:shadow-2xl hover:shadow-purple-400/20 transition-all duration-500 transform hover:-translate-y-2">
              <Database className="w-10 h-10 text-purple-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <div className="text-4xl md:text-5xl font-bold text-purple-400 mb-2">1000+</div>
              <div className="text-gray-400 font-medium">Solutions Deployed</div>
              <div className="text-xs text-purple-400/60 mt-2">Across 50+ Industries</div>
            </div>
            
            <div className="group bg-black/30 backdrop-blur-xl border border-blue-400/30 rounded-2xl p-8 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-400/20 transition-all duration-500 transform hover:-translate-y-2">
              <Shield className="w-10 h-10 text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <div className="text-4xl md:text-5xl font-bold text-blue-400 mb-2">150+</div>
              <div className="text-gray-400 font-medium">Satisfied Clients</div>
              <div className="text-xs text-blue-400/60 mt-2">99.9% Success Rate</div>
            </div>
            
            <div className="group bg-black/30 backdrop-blur-xl border border-purple-400/30 rounded-2xl p-8 hover:border-purple-400 hover:shadow-2xl hover:shadow-purple-400/20 transition-all duration-500 transform hover:-translate-y-2">
              <Globe2 className="w-10 h-10 text-purple-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <div className="text-4xl md:text-5xl font-bold text-purple-400 mb-2">24/7</div>
              <div className="text-gray-400 font-medium">Matrix Support</div>
              <div className="text-xs text-purple-400/60 mt-2">Always Connected</div>
            </div>
          </div>

          {/* Enhanced CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button 
              onClick={scrollToServices}
              className="group relative bg-gradient-to-r from-purple-500 to-blue-500 text-white px-10 py-5 rounded-full font-bold text-xl hover:from-purple-400 hover:to-blue-400 transition-all duration-300 transform hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/30 flex items-center space-x-3 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-10">Enter The Matrix</span>
              <ArrowRight className="w-6 h-6 relative z-10 group-hover:translate-x-2 transition-transform duration-300" />
            </button>
            
            <button className="group bg-black/40 backdrop-blur-xl text-white px-10 py-5 rounded-full font-bold text-xl border-2 border-purple-400/40 hover:bg-purple-400/10 hover:border-purple-400 hover:shadow-2xl hover:shadow-purple-400/20 transition-all duration-300 flex items-center space-x-3">
              <Play className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
              <span>Watch Demo</span>
            </button>
          </div>

          {/* Service Preview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-6xl mx-auto">
            <div className="group bg-black/20 backdrop-blur-xl border border-purple-400/20 rounded-2xl p-8 hover:bg-purple-400/5 hover:border-purple-400 hover:shadow-2xl hover:shadow-purple-400/10 transition-all duration-500 transform hover:-translate-y-3">
              <div className="relative mb-6">
                <Code2 className="w-12 h-12 text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors duration-300">Web Development</h3>
              <p className="text-gray-400 mb-4 leading-relaxed">Professional websites that establish your digital dominance</p>
              <div className="text-purple-400 font-bold text-xl">Starting at $49.99</div>
            </div>
            
            <div className="group bg-black/20 backdrop-blur-xl border border-blue-400/20 rounded-2xl p-8 hover:bg-blue-400/5 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-400/10 transition-all duration-500 transform hover:-translate-y-3 md:scale-105">
              <div className="relative mb-6">
                <Shield className="w-12 h-12 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-xs font-bold">POPULAR</div>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">E-Commerce Store</h3>
              <p className="text-gray-400 mb-4 leading-relaxed">From Zero to Online in a Flash - Complete store solutions</p>
              <div className="text-blue-400 font-bold text-xl">Starting at $199.99</div>
            </div>
            
            <div className="group bg-black/20 backdrop-blur-xl border border-purple-400/20 rounded-2xl p-8 hover:bg-purple-400/5 hover:border-purple-400 hover:shadow-2xl hover:shadow-purple-400/10 transition-all duration-500 transform hover:-translate-y-3">
              <div className="relative mb-6">
                <Zap className="w-12 h-12 text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors duration-300">Application Software</h3>
              <p className="text-gray-400 mb-4 leading-relaxed">Custom solutions that transcend conventional boundaries</p>
              <div className="text-purple-400 font-bold text-xl">Starting at $999.99</div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-8 h-12 border-2 border-purple-400/60 rounded-full flex justify-center backdrop-blur-sm">
              <div className="w-2 h-4 bg-gradient-to-b from-purple-400 to-blue-400 rounded-full mt-2 animate-pulse"></div>
            </div>
            <div className="text-purple-400/60 text-xs mt-2 font-medium">Scroll to Explore</div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
      `}</style>
    </section>
  );
};

export default Hero;