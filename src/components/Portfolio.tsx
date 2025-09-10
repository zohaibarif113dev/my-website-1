import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Check, Zap, ShoppingCart, Smartphone, Globe } from 'lucide-react';

const Portfolio: React.FC = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [hoveredService, setHoveredService] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      title: "Web Development",
      subtitle: "Professional Business Websites",
      price: "$49.99",
      originalPrice: "$99.99",
      description: "Complete web solutions that establish your digital presence with modern design and functionality",
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: Globe,
      features: [
        "Responsive Design",
        "SEO Optimized",
        "Mobile-First Approach",
        "Fast Loading Speed",
        "Contact Forms",
        "Social Media Integration",
        "Basic Analytics",
        "1 Year Support"
      ],
      popular: false
    },
    {
      id: 2,
      title: "E-Commerce Store",
      subtitle: "From Zero to Online in a Flash",
      price: "$199.99",
      originalPrice: "$399.99",
      description: "Complete online store setup with payment processing, inventory management, and sales optimization",
      image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: ShoppingCart,
      features: [
        "Product Catalog Setup",
        "Payment Gateway Integration",
        "Inventory Management",
        "Order Processing System",
        "Customer Accounts",
        "Shopping Cart & Checkout",
        "Sales Analytics Dashboard",
        "Marketing Tools Integration"
      ],
      popular: true
    },
    {
      id: 3,
      title: "Application Software",
      subtitle: "Custom Business Solutions",
      price: "$999.99",
      originalPrice: "$1,999.99",
      description: "Tailored software applications designed specifically for your business needs and workflows",
      image: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: Smartphone,
      features: [
        "Custom Development",
        "Database Integration",
        "User Management System",
        "API Development",
        "Cloud Deployment",
        "Security Implementation",
        "Performance Optimization",
        "Ongoing Maintenance"
      ],
      popular: false
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-500/20 to-cyan-500/20 border border-green-400/30 rounded-full px-6 py-2 mb-6">
            <Zap className="w-4 h-4 text-green-400" />
            <span className="text-green-400 text-sm font-medium">Service Packages</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
              Complete
            </span>
            {' '}Software Solutions
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Choose from our comprehensive service packages designed to transform your business 
            and establish your digital dominance in the market.
          </p>

          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-500/10 to-cyan-500/10 border border-green-400/30 rounded-full px-6 py-3">
            <Zap className="w-5 h-5 text-green-400" />
            <span className="text-green-400 font-semibold text-lg">From Zero to Online in a Flash!</span>
          </div>
        </div>

        {/* Service Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={service.id}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
              className={`relative group bg-black/40 backdrop-blur-sm rounded-3xl overflow-hidden border-2 transition-all duration-500 transform hover:-translate-y-4 ${
                service.popular 
                  ? 'border-green-400 shadow-2xl shadow-green-400/20 scale-105' 
                  : 'border-green-400/20 hover:border-green-400 hover:shadow-2xl hover:shadow-green-400/10'
              } ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-green-500 to-cyan-500 text-black px-6 py-2 rounded-full font-bold text-sm shadow-lg">
                    MOST POPULAR
                  </div>
                </div>
              )}

              {/* Service Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-green-900/20 to-transparent"></div>
                
                {/* Service Icon */}
                <div className="absolute top-4 right-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-cyan-500 rounded-xl flex items-center justify-center">
                    <service.icon className="w-6 h-6 text-black" />
                  </div>
                </div>

                {/* Price Badge */}
                <div className="absolute bottom-4 left-4">
                  <div className="bg-black/80 backdrop-blur-sm rounded-xl p-3 border border-green-400/30">
                    <div className="flex items-baseline space-x-2">
                      <span className="text-2xl font-bold text-green-400">{service.price}</span>
                      <span className="text-sm text-gray-400 line-through">{service.originalPrice}</span>
                    </div>
                    <div className="text-xs text-gray-300">Starting Price</div>
                  </div>
                </div>
              </div>

              {/* Service Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-green-400 font-medium mb-4">
                  {service.subtitle}
                </p>
                
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-gradient-to-r from-green-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-black" />
                      </div>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button 
                  onClick={scrollToContact}
                  className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2 group/btn ${
                    service.popular
                      ? 'bg-gradient-to-r from-green-500 to-cyan-500 text-black hover:from-green-400 hover:to-cyan-400 transform hover:scale-105'
                      : 'bg-gradient-to-r from-green-500/20 to-cyan-500/20 border border-green-400/30 text-green-400 hover:bg-gradient-to-r hover:from-green-500 hover:to-cyan-500 hover:text-black'
                  }`}
                >
                  <span>Get Started Now</span>
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform duration-200" />
                </button>
              </div>

              {/* Hover Effect Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-green-500/10 to-cyan-500/10 border border-green-400/30 rounded-3xl p-12 backdrop-blur-sm">
            <h3 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Ready to Transform Your Business?
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join hundreds of satisfied clients who have revolutionized their digital presence with TheMatrix Solutions
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={scrollToContact}
                className="bg-gradient-to-r from-green-500 to-cyan-500 text-black px-8 py-4 rounded-full font-semibold text-lg hover:from-green-400 hover:to-cyan-400 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <div className="text-green-400 font-medium">
                💡 Free consultation included with every package
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;