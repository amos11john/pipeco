import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Target, Eye, Award, Users, Calendar, Globe, Shield, Zap } from 'lucide-react';
import Section from '../components/common/Section';
import Container from '../components/common/Container';
import Card from '../components/ui/Card';

const About = () => {
  const companyValues = [
    {
      icon: Target,
      title: "Our Mission",
      description: "Empowering Filipinos with superior water solutions—whether for residential, agricultural, commercial, or industrial applications—backed by advanced engineering, unwavering quality, and eco-friendly practices.",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: Eye,
      title: "Our Vision",
      description: "To be the Philippines’ foremost provider of innovative, sustainable, and reliable water storage systems that help communities thrive.",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: Award,
      title: "Industry Awards",
      description: "At Pipeco Group, we take pride in our achievements, including being recognized with prestigious awards such as WRAS Approved Material and ISO Certification for Quality, Environmental, Health & Safety.",
      color: "bg-purple-100 text-purple-600"
    }
  ];

  const timeline = [
    /*{
      year: "1984",
      title: "Company Founded",
      description: "Established in Malaysia as an engineering hardware company.",
      icon: Calendar,
      color: "from-blue-500 to-blue-600"
    },
    {
      year: "1989",
      title: "Entered Water Tank Business",
      description: "Ventured into sectional panel water tank manufacturing. Today, PIPECO is a global leader in pressed steel and GRP water storage solutions, with production facilities in Gimhae, Korea capable of producing over 300,000 GRP panels annually.",
      icon: Shield,
      color: "from-green-500 to-green-600"
    },
    {
      year: "2003",
      title: "ISO Accreditation",
      description: "Accredited with ISO 9001:2008, ensuring stringent quality standards.",
      icon: Globe,
      color: "from-purple-500 to-purple-600"
    },*/
    {
      year: "2010",
      title: "Started in UAE",
      description: "Built partnerships across Southeast Asia, the Middle East (U.A.E, Qatar, Saudi Arabia, Oman), and Europe (France, Belgium), as well as Australia. Accredited with ISO 9001:2008, ensuring stringent quality standards.",
      icon: Zap,
      color: "from-orange-500 to-orange-600"
    },
    {
      year: "Today",
      title: "Industry Leader",
      description: "Operartes and producing GRP and steel panels, serving clients worldwide.",
      icon: Globe,
      color: "from-red-500 to-red-600"
    }
  ];

  const teamStats = [
    { number: "6200+", label: "Successfully finished projects" },
    { number: "15000+", label: "GRP Tanks delivered in UAE" },
    { number: "15+", label: "Years of Experience in UAE" },
    { number: "50+", label: "Experienced Technical Strength" }
  ];

  return (
    <div className="pt-16 lg:pt-20">
      <Helmet>
        <title>About Us - PIPECO GROUP Solutions</title>
        <meta name="description" content="Learn about PIPECO GROUP's two-decade legacy of engineering excellence, our mission, vision, and the milestones that shaped our industry leadership." />
      </Helmet>

      {/* Hero Banner */}
      <Section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/pagetitle-bg.jpg')] bg-contain bg-no-repeat bg-center opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 via-slate-800/90 to-blue-900/95"></div>
        
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              About Us
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 leading-relaxed">
              Two decades of engineering excellence, innovation, and unwavering 
              commitment to PIPECO GROUP industrial pipeline solutions worldwide.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Company Background */}
      <Section className="py-20 bg-white">
        <Container>
          <div className="grid grid-cols-1  gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">
                We Are Specialized In Manufacturing Of Water Tanks
              </h2>
              <div className="mt-6 space-y-6 text-gray-700 text-base md:text-lg leading-relaxed">
                  <p>
                    At Pipeco Group, we deliver world-class water management services
                    rooted in over 15 years of global experience. Leveraging our
                    cutting-edge production facility in Gimhae, Korea, we design,
                    manufacture, and install a diverse range of premium water storage
                    solutions—now proudly serving communities and industries across the
                    Philippines. We offer solutions for residential, commercial,
                    agricultural, and industrial applications.
                  </p>
        
                  <p>
                    We are specialized in manufacturing and installing GRP Water Tanks,
                    HDG Water Tanks, Stainless Steel Tanks, Eazy Water Tanks, GRP
                    Cylindrical Tanks, Bolted Zinc Aluminum Steel Tanks, Corrugated
                    Steel Tanks, Glass Fused To Steel Tanks, and Epoxy Coated Tanks.
                  </p>
        
                  <p>
                    Our advanced technology has received ISO, WRAS(UK), PSB(SINGAPORE)
                    quality certificates. We have expanded our presence in more than 35
                    countries and 1 Tank getting completely installed every 24 hours.
                  </p>
              </div>
            </motion.div>
            
            {/*  <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <img
                src="/1.jpg"
                alt="Industrial pipeline facility showcasing VegCo's engineering excellence"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent rounded-2xl"></div>
              
              {/* Floating Stats */}
             {/*  <div className="absolute -bottom-8 -left-8 bg-white rounded-xl shadow-lg p-6 border border-slate-200">
                <div className="text-3xl font-bold text-blue-600 mb-1">6200+</div>
                <div className="text-sm text-slate-600">Projects Delivered</div>
              </div>
              
              <div className="absolute -top-8 -right-8 bg-white rounded-xl shadow-lg p-6 border border-slate-200">
                <div className="text-3xl font-bold text-green-600 mb-1">35+</div>
                <div className="text-sm text-slate-600">Countries Served</div>
              </div>
            </motion.div> */}
          </div>
        </Container>
      </Section>

      {/* Mission, Vision, Awards Cards */}
      <Section className="py-20 bg-slate-50">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Our Foundation
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              The core principles and achievements that drive our commitment 
              to excellence in every project we undertake.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {companyValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <Card className="h-full text-center relative overflow-hidden" hover>
                  <div className="relative z-10">
                    <div className={`w-20 h-20 ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <value.icon className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">
                      {value.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/5 to-transparent rounded-full transform translate-x-16 -translate-y-16 group-hover:scale-150 transition-transform duration-500"></div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Visual Timeline */}
      <Section className="py-20 bg-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Our Journey Through Time
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Key milestones that have shaped PIPECO Group into the industry 
              leader we are today, marking our evolution and growth.
            </p>
          </motion.div>

          {/* Desktop Timeline */}
          <div className="hidden lg:block relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-200 via-blue-300 to-blue-200"></div>
            
            <div className="space-y-16">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                    <Card className="inline-block max-w-md group hover:shadow-xl transition-all duration-300">
                      <div className="flex items-center space-x-4 mb-4">
                        {index % 2 === 0 ? (
                          <>
                            <div>
                              <div className="text-3xl font-bold text-slate-900 mb-1">
                                {item.year}
                              </div>
                              <h3 className="text-xl font-bold text-slate-900">
                                {item.title}
                              </h3>
                            </div>
                            <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                              <item.icon className="w-8 h-8 text-white" />
                            </div>
                          </>
                        ) : (
                          <>
                            <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                              <item.icon className="w-8 h-8 text-white" />
                            </div>
                            <div>
                              <div className="text-3xl font-bold text-slate-900 mb-1">
                                {item.year}
                              </div>
                              <h3 className="text-xl font-bold text-slate-900">
                                {item.title}
                              </h3>
                            </div>
                          </>
                        )}
                      </div>
                      <p className="text-slate-600">
                        {item.description}
                      </p>
                    </Card>
                  </div>
                  
                  <div className="relative z-10 w-6 h-6 bg-white border-4 border-blue-600 rounded-full shadow-lg"></div>
                  
                  <div className="w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mobile Timeline */}
          <div className="lg:hidden space-y-8">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="group hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <item.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="text-2xl font-bold text-slate-900">
                          {item.year}
                        </div>
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <h3 className="text-lg font-bold text-slate-900">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Team Stats */}
      <Section className="py-20 bg-gradient-to-r from-blue-600 via-blue-700 to-slate-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/159298/gears-cogs-machine-machinery-159298.jpeg')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/95 to-slate-800/95"></div>
        
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              By the Numbers
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Our achievements reflect our commitment to excellence and 
              the trust our clients place in our expertise.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {teamStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="text-5xl md:text-6xl font-bold text-white mb-2 group-hover:scale-110 transition-transform">
                  {stat.number}
                </div>
                <div className="text-blue-200 font-medium text-lg">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Leadership Team Preview */}
      <Section className="py-20 bg-slate-50">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Leadership Excellence
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our experienced leadership team brings decades of industry expertise, 
              guiding PIPECO GROUP toward continued innovation and growth.
            </p>
            
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Mr. Saleem Pasha", role: "Founder and Chairman", image: "/leaders/founder.jpg" },
              { name: "Criselda Umandal", role: "General Manager", image: "/leaders/gm.jpg" },
              { name: "Syed Hammad", role: "Product Manager", image: "/leaders/pm.png" }
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <Card className="text-center group" hover>
                  <div className="relative mb-6">
                    <img
                      src={member.image}
                      alt={`${member.name} - ${member.role}`}
                      className="w-24 h-24 rounded-full mx-auto object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent rounded-full"></div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 font-medium">
                    {member.role}
                  </p>
                </Card>
              </motion.div>
            ))} 
            
          </div>
        </Container>
      </Section>
    </div>
  );
};

export default About;