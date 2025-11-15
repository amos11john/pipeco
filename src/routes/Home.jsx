import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Download, Shield, Target, Award, Users, Star, Quote } from 'lucide-react';
import { useScrollReveal } from '../lib/useScrollReveal';
import Section from '../components/common/Section';
import Container from '../components/common/Container';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import Carousel from '../components/ui/Carousel';
import { Link } from 'react-router-dom';

const Home = () => {
  const [heroRef, heroInView] = useScrollReveal();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const productCategories = [
    {
      title: "GRP Watek Tanks",
      description: "Glass Reinforced Plastic piping solutions",
      image: "/products/pro-1.jpg",
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "HDG Water Tanks",
      description: "Hot Dip Galvanized steel solutions",
      image: "/products/pro-3.jpg",
      color: "from-slate-500 to-slate-600"
    },
    {
      title: "Bolted Zinc Aluminum Steel Tanks",
      description: "Water storage for fire fighting, raw, process, domestic, potable, and rainwater use.",
      image: "/products/pro-8.jpg",
      color: "from-orange-500 to-orange-600"
    }
  ];

  const whyBestValues = [
    {
      icon: Target,
      title: "Our Mission",
      description: "Empowering Filipinos with superior water solutions—whether for residential, agricultural, commercial, or industrial applications—backed by advanced engineering, unwavering quality, and eco-friendly practices.",
      badge: "Mission"
    },
    {
      icon: Users,
      title: "Our Vision",
      description: "To be the Philippines’ foremost provider of innovative, sustainable, and reliable water storage systems that help communities thrive.",
      badge: "Vision"
    },
    {
      icon: Award,
      title: "Industry Awards",
      description: "Our tanks are engineered and tested according to international standards such as ISO, WRAS (UK), PSB (Singapore), and BS-EN. Decades of Proven Reliability: We stand behind our products with a 10-year warranty—an assurance seldom matched in the industry.",
      badge: "Excellence"
    },
    {
      icon: Shield,
      title: "Customer-Centric Approach",
      description: "From tailored design to installation and ongoing service, we prioritize your needs at every step.",
      badge: "Safety"
    }
  ];

  const testimonials = [
    {
      quote: "Pipeco Group has been our go-to supplier for GRP water tanks, and their consistent service over the past two decades speaks volumes about their reliability. The fact that they adhere to BS EN 13280: 2001 standards gives us confidence in the quality of their products. We look forward to continuing our partnership with Pipeco Group for years to come.",
      author: "Reliable Partner for Over Two Decades",
    },
    {
      quote: "Pipeco Group's GRP water tanks have not only met but exceeded our expectations. The products, certified by ISO and WARS, showcase international quality standards. What's impressive is their success in the overseas market, attaining excellent feedback. Choosing Pipeco Group means choosing excellence, both locally and globally.",
      author: "International Quality, Local Excellence"
    },
    {
      quote: "We have been sourcing GRP water tanks from Pipeco Group for several years, and their commitment to quality actured under stringent standards, and the ISO and WARS certifications ensure top-notch reliability. Pipeco Group's dedicationnto maintaining these high standards has made them a trusted partner for our water storage needs.",
      author: "Great Quality and Service!",
    },
  ];

  // Prepare testimonial cards for carousel
  const testimonialCards = testimonials.map((testimonial, index) => (
    <Card key={index} className="relative h-full group hover:shadow-xl transition-all duration-300 mx-4">
      <div className="absolute top-4 left-4 text-blue-200">
        <Quote className="w-12 h-12" />
      </div>
      <div className="relative z-10 pt-8">
        <blockquote className="text-slate-700 text-lg leading-relaxed mb-6 italic">
          "{testimonial.quote}"
        </blockquote>
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
            
          </div>
          <div>
            <div className="font-bold text-slate-900">{testimonial.author}</div>
            <div className="text-slate-600 text-sm">{testimonial.position}</div>
            <div className="text-blue-600 text-sm font-medium">{testimonial.company}</div>
          </div>
        </div>
        <div className="flex mt-4 space-x-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
          ))}
        </div>
      </div>
    </Card>
  ));

  return (
    <div>
      <Helmet>
        <title>PIPECO GROUP - Leading Pipeline Solutions & Industrial Excellence</title>
        <meta name="description" content="Professional industrial pipeline solutions with 35+ years of experience. Comprehensive product categories, guaranteed quality, and proven results across 500+ projects." />
      </Helmet>

      {/* Hero Section */}
      <Section className="relative min-h-screen flex items-center bg-gradient-to-br from-blue-900 via-slate-800 to-blue-900 text-white overflow-hidden pt-16 lg:pt-20">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 via-slate-800/90 to-blue-900/95"></div>
        
        <Container className="relative z-10">
          <motion.div
            ref={heroRef}
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto text-center"
          >
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={heroInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <div className="inline-flex items-center justify-center mb-6">
                <img 
                  src="/logo.png" 
                  alt="PipeCo Group Logo" 
                  className="h-24 w-auto"
                />
              </div>
            </motion.div>

            {/* Headlines */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-white">PIPECO GROUP</span>
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-blue-100 leading-relaxed max-w-3xl mx-auto">
              Your Partner in Reliable Water Storage Solutions.
            </p>

            {/* Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <a 
                href="/pipecogroup-profile-2023.pdf" 
                download="PIPECO-GROUP-Profile-2023.pdf"
                className="inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 px-8 py-4 text-lg group bg-white text-blue-900 hover:bg-blue-50 shadow-lg hover:shadow-xl"
              >
                <Download className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                Download Profile
              </a>
              
            </motion.div>
          </motion.div>
        </Container>
      </Section>

      {/* Product Categories Strip */}
      <Section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Explore Our Diverse Range of High-Quality Products.
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Comprehensive solutions across eight specialized categories, 
              engineered for industrial excellence and reliability.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group cursor-pointer"
              >
                <Card className="overflow-hidden h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="relative">
                    <div className="h-48 overflow-hidden">
                      <img
                        src={category.image}
                        alt={category.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-80 group-hover:opacity-70 transition-opacity`}></div>
                    </div>
                    <div className="absolute inset-0 flex items-end p-6">
                      <div className="text-white">
                        <h3 className="text-xl font-bold mb-2 group-hover:scale-105 transition-transform">
                          {category.title}
                        </h3>
                        <p className="text-sm opacity-90">
                          {category.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Why We're the Best Section */}
      <Section className="py-20 bg-slate-50">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Why We're the Best
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our commitment to excellence is built on strong foundations of mission-driven 
              purpose, forward-thinking vision, and industry-recognized achievements.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyBestValues.map((value, index) => (
              <Card key={index} className="relative overflow-hidden group hover:shadow-xl transition-all duration-300" hover>
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="relative z-10"
                >
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                      <value.icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-bold text-slate-900">
                          {value.title}
                        </h3>
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                          {value.badge}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/5 to-transparent rounded-full transform translate-x-16 -translate-y-16 group-hover:scale-150 transition-transform duration-500"></div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Testimonials Section */}
      <Section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-slate-600">
              Trusted by industry leaders worldwide
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <Carousel 
              items={testimonialCards}
              autoplay={true}
              interval={6000}
              showDots={true}
              showArrows={true}
              className="h-80 px-12"
            />
          </div>
        </Container>
      </Section>
    </div>
  );
};

export default Home;