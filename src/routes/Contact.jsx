import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Globe } from 'lucide-react';
import Section from '../components/common/Section';
import Container from '../components/common/Container';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: ''
      });
    }, 1000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["09219750031"],
      description: "Call us directly for immediate assistance"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["sales@pipecogroup.ph"], 
      description: "Send us a message and we'll respond within 24 hours"
    },
    {
      icon: MapPin,
      title: "Office",
      details: ["Unit 5A, 5F Hollywood Square Bldg. 33 West Avenue, Brgy. Nayong Kanluran, Quezon City"],
      description: "Visit our headquarters for in-person consultations"
    },
    {
      icon: Clock,
      title: "Hours",
      details: ["Mon - Fri: 8:00 AM - 6:00 PM", "Emergency: 24/7 Available"],
      description: "Regular business hours with emergency support"
    }
  ];

  const offices = [
    {
      city: "PIPECO AJMAN",
      address: "UNITED ARAB EMIRATES",
      phone: "+971 67459878, +971 67459877",
      email: "sales@pipecogroup.com",
      website: "www.pipecogroup.com"
    },
    {
      city: "PIPECO DUBAI",
      address: "UNITED ARAB EMIRATES",
      phone: "+971 43951771, +971 42438360",
      email: "sales@pipecogroup.com",
      website: "www.pipecogroup.com"
    },
    {
      city: "PIPECO GROUP",
      address: "UNITED ARAB EMIRATES",
      phone: "+971 65617225, +971 67459877",
      email: "sales@pipecogroup.com",
      website: "www.pipecogroup.com"
    },
    {
      city: "PIPECO DOHA",
      address: "QATAR",
      phone: "+974 72214844, +974 72214844, +974 77475888, +974 77214844",
      email: "salesQATAR@pipecogroup.com",
      website: "www.pipecogroup.com"
    },
    {
      city: "PIPECO RIYAD",
      address: "SAUDI ARABIA",
      phone: "+966 557198474",
      email: "sales@pipecotanks.com",
      website: "www.pipecogroup.com"
    },
    {
      city: "PIPECO BAHRAIN W.L.L",
      address: "KINGDOM OF BAHRAIN",
      phone: "+973 17300426, +973 17742568",
      email: "salesbahrain@pipecogroup.com",
      website: "www.pipecogroup.com"
    },
    {
      city: "PIPECO INDUSTRY LLC | PIPECO MUSCAT LLC",
      address: "OMAN",
      phone: "+968 90115888, +968 92277629",
      email: "salesoman@pipecogroup.com",
      website: "www.pipecogroup.com"
    },
    {
      city: "PIPECO INDUSTRIES PVT. LTD.",
      address: "INDIA",
      phone: "+91 9845333446, +91 9700264008",
      email: "sales@pipecogroup.com",
      website: "www.pipecogroup.com"
    },
    {
      city: "PIPECO AFRICA GROUP",
      address: "SOUTH AFRICA",
      phone: "+27 647227157, +27 671355251",
      email: "sales@pipecoafrica.com",
      website: "www.pipecoafrica.com"
    },
    {
      city: "PIPECO AFRICA",
      address: "ZIMBABWE",
      phone: "+263 8644301781, +263 778930545",
      email: "zimbabwe@pipecoafrica.com",
      website: "www.pipecoafrica.com"
    },
    {
      city: "PIPECO WEST AFRICA",
      address: "GHANA",
      phone: "+233 244141303, +233 273998141",
      email: "sales@pipecogroup.com",
      website: "www.pipecogroup.com"
    },
    {
      city: "PIPECO EA WATER ENGINEERING LTD.",
      address: "KENYA",
      phone: "+971 67459878, +971 67459877",
      email: "sales@pipecogroup.com",
      website: "www.pipecogroup.com"
    },
    {
      city: "PIPECO AJMAN",
      address: "UNITED ARAB EMIRATES",
      phone: "-",
      email: "sales@pipecogroup.com",
      website: "www.pipecogroup.com"
    },
    {
      city: "PIPECO JORDAN",
      address: "JORDAN",
      phone: "-",
      email: "sales@pipecogroup.com",
      website: "www.pipecogroup.com"
    },
    {
      city: "PIPECO EGYPT",
      address: "EGYPT",
      phone: "+20 1112130408, +20 1000630106",
      email: "salesegypt@pipecogroup.com",
      website: "www.pipecogroup.com"
    },
    {
      city: "PIPECO KOREA",
      address: "KOREA",
      phone: "-",
      email: "sales@pipecogroup.com",
      website: "www.pipecogroup.com"
    }
  ];

  const services = [
    "Pipeline Installation",
    "System Maintenance", 
    "Safety Inspections",
    "Emergency Repairs",
    "Consulting Services",
    "Other"
  ];

  return (
    <div className="pt-16 lg:pt-20">
      <Helmet>
        <title>Contact Us - PIPECO GROUP Solutions</title>
        <meta name="description" content="Contact PIPECO GROUP for pipeline solutions. Multiple office locations, 24/7 emergency support, and expert consultation available." />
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
              Contact Us
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Ready to discuss your industrial pipeline project? Our expert team 
              is here to provide consultation, quotes, and support for your needs.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Contact Info Cards */}
      <Section className="py-20 bg-white">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <Card key={index} className="text-center" hover>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col items-center"
                >
                  <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                    <info.icon className="w-8 h-8 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {info.title}
                  </h3>
                  <div className="space-y-1 mb-3">
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-slate-900 font-medium">
                        {detail}
                      </p>
                    ))}
                  </div>
                  <p className="text-slate-600 text-sm text-center">
                    {info.description}
                  </p>
                </motion.div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Contact Form & Map */}
      <Section className="py-20 bg-slate-50">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Office Locations
              </h2>
              <p className="text-slate-600 mb-8">
                We have multiple locations to serve you better. Visit us or reach out 
                to the office nearest to your project location.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {offices.map((office, index) => (
                  <Card key={index} hover>
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <h3 className="text-lg font-bold text-slate-900 mb-3">
                        {office.city}
                      </h3>
                      <div className="space-y-2 text-slate-600">
                        <div className="flex items-start space-x-2">
                          <MapPin className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{office.address}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone className="w-4 h-4 text-orange-500 flex-shrink-0" />
                          <span className="text-sm">{office.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Mail className="w-4 h-4 text-orange-500 flex-shrink-0" />
                          <span className="text-sm">{office.email}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Globe className="w-4 h-4 text-orange-500 flex-shrink-0" />
                          <span className="text-sm">{office.website}</span>
                        </div>
                      </div>
                    </motion.div>
                  </Card>
                ))}
              </div>

              {/* Map Placeholder */}
             {/* <Card className="mt-8 p-0 overflow-hidden">
                <div className="h-64 bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-orange-400 mx-auto mb-2" />
                    <p className="text-slate-600 font-medium">Interactive Map</p>
                    <p className="text-slate-500 text-sm">Location visualization would be here</p>
                  </div>
                </div>
              </Card> */}
            </div>
          </div>
        </Container>
      </Section>

      {/* Emergency Contact */}
       {/* <Section className="py-20 bg-gradient-to-r from-red-600 to-orange-600 text-white">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-4">
              Emergency Support Available
            </h2>
            <p className="text-xl text-red-100 mb-8">
              Critical pipeline issues don't wait for business hours. Our emergency 
              response team is available 24/7 for urgent situations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="xl" 
                variant="secondary"
                className="bg-white text-red-600 hover:bg-red-50"
              >
                <Phone className="w-5 h-5 mr-2" />
                Emergency Hotline
              </Button>
              <Button 
                size="xl" 
                variant="primary"
                className="border-white text-white hover:bg-white hover:text-red-600"
              >
                Service Areas
              </Button>
            </div>
          </div>
        </Container>
      </Section> */}
    </div>
  );
};

export default Contact;