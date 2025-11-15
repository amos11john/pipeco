import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wrench, Phone, Mail, MapPin, MessageCircle, Facebook } from 'lucide-react';
import { footerData } from '../../data/nav';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <img 
                src="/pipeco-ph-logo.png" 
                alt="PIPECO GROUP Logo" 
                className="h-8 w-auto rounded-lg"
              />
            </div>
            <p className="text-slate-300 mb-6 max-w-md">
              {footerData.company.description}
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-slate-300">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span>{footerData.company.address}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-300">
                <Phone className="w-4 h-4 text-blue-400" />
                <span>{footerData.company.phone}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-300">
                <Mail className="w-4 h-4 text-blue-400" />
                <span>{footerData.company.email}</span>
              </div>
            </div>
          </div>

          {/* Services */}
        <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              {footerData.links.services.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-slate-300 hover:text-blue-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              {footerData.links.company.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-slate-300 hover:text-blue-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            
            {/* Social Links */}
            <div className="mt-6">
              <h4 className="font-medium text-sm mb-3">Follow Us</h4>
              <div className="flex space-x-3">
                <motion.a
                  href="https://api.whatsapp.com/send/?phone=639219750031&text&type=phone_number&app_absent=0"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 bg-slate-800 rounded-lg hover:bg-blue-600 transition-colors"
                  aria-label="Whatsapp"
                >
                  <MessageCircle className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href="https://www.facebook.com/share/1F7hFbXq5v/?mibextid=wwXIfr"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 bg-slate-800 rounded-lg hover:bg-blue-600 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </motion.a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center">
          <p className="text-slate-400 text-sm">
            © {currentYear} PIPECO Group. All rights reserved.
          </p>
            {/* Developer signature */}
           <span className="text-sm">Built by</span>
          <span className="bg-gray-800 text-white text-xs px-3 py-1 rounded-full shadow-md">
            AJ Panganiban
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;