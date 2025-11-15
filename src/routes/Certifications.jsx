import React from 'react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Award, Shield, CheckCircle, Download, ExternalLink, Star, Leaf, Scale, RefreshCcw, Globe } from 'lucide-react';
import Section from '../components/common/Section';
import Container from '../components/common/Container';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Lightbox from '../components/ui/Lightbox';
import { Link } from 'react-router-dom';

const Certifications = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const openLightbox = (index) => {
    setSelectedImageIndex(index);
    setLightboxOpen(true);
  };

  const certifications = [
    {
      title: "ISO 9001",
      image: "/certs/ISO 9001.png"
    },
    {
      title: "ISO 14001",
      image: "/certs/ISO 14001.png"
    },
    {
      title: "ISO 45001",
      image: "/certs/ISO 45001.png"
    },
    {
      title: "WRAS",
      image: "/certs/WRAS.png"
    }
  ];

  const standards = [
    {
      name: "ASME B31",
      description: "Pressure piping codes for various applications"
    },
    {
      name: "API Standards",
      description: "American Petroleum Institute standards"
    },
    {
      name: "ANSI/AWWA",
      description: "American Water Works Association standards"
    },
    {
      name: "NACE International",
      description: "Corrosion engineering standards"
    },
    {
      name: "MSS-SP",
      description: "Manufacturers Standardization Society standards"
    },
    {
      name: "ASTM International",
      description: "Materials testing and specification standards"
    }
  ];

  const safetyStats = [
    { number: "0", label: "Recordable Incidents (2023)" },
    { number: "100%", label: "Safety Compliance Rate" },
    { number: "10,000+", label: "Safety Training Hours" },
    { number: "25+", label: "Years Safety Record" }
  ];

  const qualityAssuranceItems = [
    {
      icon: Leaf,
      title: "Prevent Pollution",
      color: "text-green-600"
    },
    {
      icon: Globe,
      title: "International Recognition",
      color: "text-blue-600"
    },
    {
      icon: Award,
      title: "Product of Excellent Quality",
      color: "text-purple-600"
    },
    {
      icon: Leaf,
      title: "Environmentally Friendly",
      color: "text-green-600"
    },
    {
      icon: Scale,
      title: "Compliance with Applicable Statutory",
      color: "text-orange-600"
    },
    {
      icon: RefreshCcw,
      title: "Ongoing Improvement",
      color: "text-blue-600"
    }
  ];

  // Prepare images for lightbox
  const lightboxImages = certifications.map(cert => ({
    src: cert.image,
    alt: cert.title
  }));

  return (
    <div className="pt-16 lg:pt-20">
      <Helmet>
        <title>Certifications & Compliance - PIPECO GROUP Solutions</title>
        <meta name="description" content="Industry certifications, safety standards, and quality assurance programs. ISO 9001, ASME, OSHA certified pipeline solutions." />
      </Helmet>

      {/* Hero Section */}
      <Section className="py-20 bg-gradient-to-br from-blue-900 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/pagetitle-bg.jpg')] bg-contain bg-no-repeat bg-center opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-slate-900/90"></div>
        
        <Container className="relative z-10"> 
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Certifications & Compliance
            </h1>
            <p className="text-xl text-green-100 leading-relaxed">
              Our commitment to excellence is validated by industry-leading certifications, 
              rigorous safety standards, and comprehensive compliance programs.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Safety Stats */}
      {/* <Section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Safety Performance
            </h2>
            <p className="text-xl text-slate-600">
              Our safety record speaks to our unwavering commitment to worker and environmental protection
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {safetyStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-slate-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section> */}

      {/* Certifications Grid */}
      <Section className="py-20 bg-slate-50">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Industry Certifications
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Recognized certifications that validate our expertise and commitment 
              to quality, safety, and environmental responsibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {certifications.map((cert, index) => (
              <Card key={index} className="overflow-hidden cursor-pointer" hover>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => openLightbox(index)}
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-contain bg-white hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900 text-center">
                      {cert.title}
                    </h3>
                  </div>
                </motion.div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Standards Compliance */}
      {/* <Section className="py-20 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Company Standard Compliance
              </h2>
              <p className="text-slate-600 mb-8">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod 
                tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, 
                quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {standards.map((standard, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-slate-900">{standard.name}</h4>
                      <p className="text-sm text-slate-600">{standard.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/5691659/pexels-photo-5691659.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Safety compliance and standards"
                className="rounded-xl shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-900/30 to-transparent rounded-xl"></div>
            </div>
          </div>
        </Container>
      </Section> */}

      {/* Quality Assurance */}
      <Section className="py-20 bg-white">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Quality Assurance Program
            </h2>
            <p className="text-xl text-slate-600 mb-12">
              We shall consistently produce, deliver and improve the fabrication process of Fiber-Glass Reinforced Polyester (FRP/ GRP) sectional tank to meet service contract, customer's satisfaction, product standard requirements and corporate social responsibilities. The cornerstone to achieve our policy is through:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mb-12">
              {qualityAssuranceItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <item.icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${item.color}`} />
                  <span className="font-bold text-slate-900">{item.title}</span>
                </motion.div>
              ))}
            </div>
            
            <p className="text-xl text-slate-600 text-center max-w-4xl mx-auto">
              This policy shall be communicated to all concerned parties via orientation, training and any other means deemed suitable. This policy shall serve as a framework for setting measurable objectives.
            </p>
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-4">
              Questions About Our Certifications?
            </h2>
            <p className="text-xl text-green-100 mb-8">
              Our compliance team is ready to discuss how our certifications 
              and quality standards align with your project requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button 
                  size="xl" 
                  variant="secondary"
                  className="bg-white text-green-600 hover:bg-green-50"
                >
                  Contact Compliance Team
                </Button>
              </Link>
              <Link to="/products">
                <Button 
                  size="xl" 
                  variant="primary"
                  className="border-white text-white hover:bg-white hover:text-green-600"
                >
                  View Services
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* Lightbox */}
      <Lightbox
        images={lightboxImages}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        initialIndex={selectedImageIndex}
      />
    </div>
  );
};

export default Certifications;