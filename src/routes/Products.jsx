import React, { useRef } from 'react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Wrench, Shield, Settings, Zap, CheckCircle, Download, Cylinder } from 'lucide-react';
import Section from '../components/common/Section';
import Container from '../components/common/Container';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { Link } from 'react-router-dom';

const Products = () => {
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const productModalTriggerRef = useRef(null);

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const closeProductModal = () => {
    setIsProductModalOpen(false);
    setSelectedProduct(null);
  };

  const services = [
    {
      icon: Wrench,
      title: "GRP Tank Installation",
      description: "We provide comprehensive installation services, from initial consultation to final setup, ensuring a seamless process tailored to your project requirements.",
      features: ["Expert Installation Team", "Quality Assurance", "Tailored Solutions", "Timely Completion"]
    },
    {
      icon: Settings,
      title: "GRP Tank Maintenance",
      description: "GRP tanks are widely used for storing water, chemicals, and other liquids due to their durability and corrosion-resistant properties. However, like any storage system, they require regular maintenance to ensure optimal performance and longevity.",
      features: ["Prevent Leaks", "Ensure Water Quality", "Prolong Tank Lifespan", "Compliance with Regulations"]
    },
    {
      icon: Shield,
      title: "GRP Tank Replacement",
      description: "When your GRP (Glass Reinforced Plastic) tank reaches the end of its lifespan or sustains irreparable damage, replacement becomes essential to ensure safe and reliable storage.",
      features: ["Initial Assessment", "Decommissioning and Removal", "New Tank Installation", "Testing and Commissioning"]
    },
    {
      icon: Zap,
      title: "GRP Tank Inspection",
      description: "GRP (Glass Reinforced Plastic) tanks are known for their durability and resistance to corrosion, but like all storage systems, they require regular inspections to ensure they remain safe, functional, and compliant with regulations.",
      features: ["Visual and Structural Inspection", "Internal Inspection", "Leak Detection", "Ultrasonic and Thickness Testing", "Corrosion and Damage Assessment", "Compliance Inspection"]
    },
     {
      icon: Cylinder,
      title: "Application",
      description: "",
      features: ["Portable Water Storage Tank", "Rainwater Harvesting", "Fire Protection System", "Agricultural Irrigation", "Industrial Process Water", "Water Storage Tank"]
    }
  ];

  const productCategories = [
    {
      title: "GRP Watek Tanks",
      description: "Glass Reinforced Plastic piping solutions",
      image: "/products/pro-1.jpg",
      color: "from-blue-500 to-blue-600",
      brochure: "/brochures/GRP.pdf",
      details: [
        "Made from glass-reinforced plastic using the latest SMC (Sheet Moulding Compound) molding processes at 150 °C, ensuring a smooth, high-strength finish.",
        "Certified WRAS and TSE compliant; UV-stabilized to inhibit algae growth.",
        "Built with hot-dipped galvanized steel for external support, SS316 stainless steel internally, and GRP poles for roof reinforcement.",
        "Optional features include non-toxic PVC sealants, SS316/A4 bolts and nuts, galvanized-ladder accessories, and customizable water-level indicators.",
        "Exceeds standards like BS EN 13280:2001 and BS 7491 Part 3:1994."
      ]
    },
    {
      title: "HDG Water Tanks",
      description: "Hot Dip Galvanized steel solutions",
      image: "/products/pro-3.jpg",
      color: "from-slate-500 to-slate-600",
      brochure: "/brochures/HDG.pdf",
      details: [
        "Manufactured using high-strength steel sheets that are fully hot-dip galvanized to provide maximum corrosion resistance.",
        "Designed for long-term durability in various environments, making them suitable for potable water, irrigation, fire protection, and industrial applications.",
        "Easy to assemble on-site with bolted panel systems, reducing installation time and costs.",
        "Built to international quality standards, ensuring reliability and safety across projects.",
        "An affordable yet durable alternative to stainless steel tanks, ideal for clients seeking a balance between cost-efficiency and strength."
      ]
    },
    {
      title: "Bolted Zinc Aluminum Steel Tanks",
      description: "Water storage for fire fighting, raw, process, domestic, potable, and rainwater use.",
      image: "/products/pro-8.jpg",
      color: "from-orange-500 to-orange-600",
      brochure: "/brochures/ZINC.pdf",
      details: [
        "Crafted from steel sheets coated with zinc-aluminum alloy for superior corrosion resistance, strength, and long-term durability.",
        "Engineered for tough environments—including fire fighting, process water, domestic use, and potable and rainwater storage— with minimal maintenance requirements.",
        "Designed to meet fire protection standards: positive head or suction lift for pump efficiency, with proper pump-head configuration.",
        "Ideal for industrial wastewater and processing applications—critical for municipalities, food & beverage, pharma, automotive, pulp and paper, mining, and manufacturing sectors."
      ]
    }
  ];

  const specifications = [
    {
      category: "Materials",
      items: ["Stainless Steel", "Carbon Steel", "Alloy Pipes", "Composite Materials"]
    },
    {
      category: "Pressure Ratings",
      items: ["150 PSI", "300 PSI", "600 PSI", "Custom High-Pressure"]
    },
    {
      category: "Pipe Sizes",
      items: ["1/2\" to 48\" diameter", "Custom sizing available", "Metric and Imperial", "Specialized configurations"]
    },
    {
      category: "Applications",
      items: ["Chemical Processing", "Oil & Gas", "Manufacturing", "Power Generation"]
    }
  ];

  const process = [
    {
      step: "01",
      title: "Consultation",
      description: "Thorough assessment of your project requirements, site conditions, and water storage needs."
    },
    {
      step: "02",
      title: "Design",
      description: "Tailored engineering designs that meet international standards and client specifications for water tanks and pipeline systems."
    },
    {
      step: "03",
      title: "Manufacturing & Installation",
      description: "High-quality tank manufacturing and professional installation by certified Pipeco technicians with strict quality assurance."
    },
    {
      step: "04",
      title: "Testing & Commissioning",
      description: "Rigorous testing and commissioning to ensure durability, safety, and optimal system performance."
    },
    {
      step: "05",
      title: "Maintenance & Support",
      description: "Comprehensive after-sales support and maintenance services to maximize the lifespan and efficiency of your water storage systems."
    }
  ];

  return (
    <div className="pt-16 lg:pt-20">
      <Helmet>
        <title>Products & Services - PIPECO GROUP Solutions</title>
        <meta name="description" content="Comprehensive pipeline installation, maintenance, and safety services. Custom solutions for industrial applications." />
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
              Our Products & Services
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Comprehensive pipeline solutions designed to meet the most demanding 
              industrial requirements with uncompromising quality and safety standards.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Services Grid */}
      <Section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Elevating Standards Worldwide with Premium GRP Water Tanks
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            For over two decades, we've stood as leaders in manufacturing, supplying, and exporting GRP water tanks all over the world. Committed to unwavering service, we assure our potential clients of a continued legacy of excellence &
We are part of this project Eliminate CO2 44.01
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden" hover>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  
                >
                  
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                        <service.icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-slate-600 mb-4">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm text-slate-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </Card>
            ))}
          </div>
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
                onClick={() => openProductModal(category)}
                ref={productModalTriggerRef}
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

      {/* Process */}
      <Section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-slate-600">
              A systematic approach ensuring reliable water storage and management solutions from start to finish
            </p>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-blue-200 transform -translate-y-1/2"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              {process.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center relative"
                >
                  <div className="relative z-10 bg-white p-4">
                    <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-4 mx-auto">
                      {step.step}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 text-sm">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-4">
              Ready to Discuss Your Project?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Contact our technical team to discuss your specific requirements 
              and receive a customized solution proposal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button 
                  size="xl" 
                  variant="secondary"
                  className="bg-white text-blue-600 hover:bg-blue-50"
                >
                  Get Quote
                </Button>
              </Link>
              <Link to="/certifications">
                <Button 
                  size="xl" 
                  variant="primary"
                  className="border-white text-white hover:bg-white hover:text-blue-600"
                >
                  View Certifications
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* Product Modal */}
      <Modal
        isOpen={isProductModalOpen}
        onClose={closeProductModal}
        title={selectedProduct?.title}
        size="lg"
        triggerElementRef={productModalTriggerRef}
      >
        {selectedProduct && (
          <div className="space-y-6">
            <div className="aspect-video overflow-hidden rounded-lg">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Product Details</h3>
              <ul className="space-y-3">
                {selectedProduct.details.map((detail, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-600 leading-relaxed">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-end space-y-3 sm:space-y-0 sm:space-x-3 pt-4 border-t border-slate-200">
              <Button onClick={closeProductModal}>
                Close
              </Button>
              {selectedProduct.brochure && (
                <a 
                  href={selectedProduct.brochure} 
                  download={`${selectedProduct.title.replace(/\s+/g, '-')}-Brochure.pdf`}
                  className="inline-flex"
                >
                  <Button className="bg-green-600 hover:bg-green-700 text-white">
                    <Download className="w-4 h-4 mr-2" />
                    Download Brochure
                  </Button>
                </a>
              )}
              <Link to="/contact">
                <Button onClick={closeProductModal}>
                  Request Quote
                </Button>
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Products;