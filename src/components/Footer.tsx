import React from 'react';
import { Code, Mail, Phone, MapPin, Twitter, Linkedin, Github, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white border-t border-green-400/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Code className="w-8 h-8 text-green-400" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              </div>
              <span className="text-2xl font-bold">
                The<span className="text-green-400">Matrix</span> Solutions
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Transforming businesses through revolutionary software solutions. 
              We architect digital realities that transcend conventional boundaries and unlock infinite possibilities.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-900 border border-green-400/30 rounded-lg flex items-center justify-center hover:bg-green-400/10 hover:border-green-400 transition-colors duration-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-900 border border-green-400/30 rounded-lg flex items-center justify-center hover:bg-green-400/10 hover:border-green-400 transition-colors duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-900 border border-green-400/30 rounded-lg flex items-center justify-center hover:bg-green-400/10 hover:border-green-400 transition-colors duration-300">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-900 border border-green-400/30 rounded-lg flex items-center justify-center hover:bg-green-400/10 hover:border-green-400 transition-colors duration-300">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-green-400">Matrix Services</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-200">Web Development</a></li>
              <li><a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-200">Mobile Applications</a></li>
              <li><a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-200">Cloud Solutions</a></li>
              <li><a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-200">AI & Analytics</a></li>
              <li><a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-200">Cybersecurity</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-cyan-400">Organization</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors duration-200">About The Matrix</a></li>
              <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors duration-200">Our Architects</a></li>
              <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors duration-200">Join The Matrix</a></li>
              <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors duration-200">Matrix Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors duration-200">Success Stories</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-green-400">Connect</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-green-400" />
                <span className="text-gray-400 text-sm">connect@thematrixsolutions.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-green-400" />
                <span className="text-gray-400 text-sm">+1 (555) MATRIX-1</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-green-400 mt-0.5" />
                <span className="text-gray-400 text-sm">101 Matrix Boulevard<br />Digital City, DC 10101</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-400/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2025 TheMatrix Solutions. All digital rights reserved. Enter at your own reality.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-200">
                Privacy Matrix
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-200">
                Digital Ethics
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;