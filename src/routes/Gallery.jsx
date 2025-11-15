import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import Section from '../components/common/Section';
import Container from '../components/common/Container';
import Lightbox from '../components/ui/Lightbox';

const Gallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const categorizedGalleryData = [
    {
      title: "GRP Water Tanks",
      images: [
        {
          id: 1,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.27.52_b88a4079.jpg",
          alt: "GRP Water Tank Installation"
        },
        {
          id: 2,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.27.53_025dc23d.jpg",
          alt: "GRP Water Tank System"
        },
        {
          id: 3,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.27.53_82633be4.jpg",
          alt: "GRP Water Tank Assembly"
        },
        {
          id: 4,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.27.54_41f5fb2e.jpg",
          alt: "GRP Water Tank Structure"
        },
        {
          id: 5,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.27.56_1cbb2391.jpg",
          alt: "GRP Water Tank Panel"
        },
        {
          id: 6,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.27.56_a3929f28.jpg",
          alt: "GRP Water Tank Construction"
        },
        {
          id: 7,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.27.57_f2e0dcf9.jpg",
          alt: "GRP Water Tank Design"
        },
        {
          id: 8,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.27.58_4d2cf93e.jpg",
          alt: "GRP Water Tank Manufacturing"
        },
        {
          id: 9,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.27.59_d0a78337.jpg",
          alt: "GRP Water Tank Quality"
        },
        {
          id: 10,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.27.59_e52969f4.jpg",
          alt: "GRP Water Tank Testing"
        },
        {
          id: 11,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.28.00_7d8380dc.jpg",
          alt: "GRP Water Tank Completion"
        },
        {
          id: 12,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.28.01_cdb67292.jpg",
          alt: "GRP Water Tank Final"
        },
        {
          id: 13,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.28.02_2945a009.jpg",
          alt: "GRP Water Tank Project"
        },
        {
          id: 14,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.45.41_05f3b5ab.jpg",
          alt: "GRP Water Tank Installation Site"
        },
        {
          id: 15,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.45.42_c9b3a758.jpg",
          alt: "GRP Water Tank Assembly Process"
        },
        {
          id: 16,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.45.43_68532254.jpg",
          alt: "GRP Water Tank Components"
        },
        {
          id: 17,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.45.43_bda2767e.jpg",
          alt: "GRP Water Tank Engineering"
        },
        {
          id: 18,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.45.43_d71461ce.jpg",
          alt: "GRP Water Tank Technology"
        },
        {
          id: 19,
          src: "/products/grp-water-tanks/WhatsApp Image 2025-09-23 at 10.45.43_e1e1d212.jpg",
          alt: "GRP Water Tank Solution"
        }
      ]
    },
    {
      title: "HDG Water Tanks",
      images: [
        {
          id: 20,
          src: "/products/hdg-water-tanks/WhatsApp Image 2025-09-23 at 10.28.00_52e90ea5.jpg",
          alt: "HDG Water Tank Installation"
        },
        {
          id: 21,
          src: "/products/hdg-water-tanks/WhatsApp Image 2025-09-23 at 10.28.01_c0f524b9.jpg",
          alt: "HDG Water Tank System"
        }
      ]
    },
    {
      title: "Bolted Zinc Aluminum Steel Tanks",
      images: [
        {
          id: 22,
          src: "/products/bolted-zinc-aluminum-steel-tanks/WhatsApp Image 2025-09-23 at 10.27.54_3d514ccf.jpg",
          alt: "Bolted Zinc Aluminum Steel Tank Construction"
        },
        {
          id: 23,
          src: "/products/bolted-zinc-aluminum-steel-tanks/WhatsApp Image 2025-09-23 at 10.27.54_4e83e616.jpg",
          alt: "Bolted Zinc Aluminum Steel Tank Assembly"
        },
        {
          id: 24,
          src: "/products/bolted-zinc-aluminum-steel-tanks/WhatsApp Image 2025-09-23 at 10.27.55_0e88c48e.jpg",
          alt: "Bolted Zinc Aluminum Steel Tank Structure"
        },
        {
          id: 25,
          src: "/products/bolted-zinc-aluminum-steel-tanks/WhatsApp Image 2025-09-23 at 10.27.55_5943a3e7.jpg",
          alt: "Bolted Zinc Aluminum Steel Tank Design"
        },
        {
          id: 26,
          src: "/products/bolted-zinc-aluminum-steel-tanks/WhatsApp Image 2025-09-23 at 10.27.55_d06838f8.jpg",
          alt: "Bolted Zinc Aluminum Steel Tank Installation"
        },
        {
          id: 27,
          src: "/products/bolted-zinc-aluminum-steel-tanks/WhatsApp Image 2025-09-23 at 10.28.03_d5e4adfb.jpg",
          alt: "Bolted Zinc Aluminum Steel Tank Project"
        },
        {
          id: 28,
          src: "/products/bolted-zinc-aluminum-steel-tanks/WhatsApp Image 2025-09-23 at 10.45.41_3db45286.jpg",
          alt: "Bolted Zinc Aluminum Steel Tank Manufacturing"
        },
        {
          id: 29,
          src: "/products/bolted-zinc-aluminum-steel-tanks/WhatsApp Image 2025-09-23 at 10.45.41_4a057753.jpg",
          alt: "Bolted Zinc Aluminum Steel Tank Quality"
        }
      ]
    }
  ];

  // Create a flat array of all images for the lightbox
  const allGalleryImages = categorizedGalleryData.flatMap(category => 
    category.images.map(image => ({
      src: image.src,
      alt: image.alt
    }))
  );

  const openLightbox = (imageSrc) => {
    const imageIndex = allGalleryImages.findIndex(img => img.src === imageSrc);
    setSelectedImageIndex(imageIndex);
    setLightboxOpen(true);
  };

  return (
    <div className="pt-16 lg:pt-20">
      <Helmet>
        <title>Gallery - PIPECO GROUP Solutions</title>
        <meta name="description" content="Explore our portfolio of completed projects, installations, and water tank solutions across various industries and applications." />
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
              Gallery
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Explore our comprehensive collection of products and services showcasing 
              our expertise in water storage solutions and industrial applications.
            </p>
          </motion.div>
        </Container>
      </Section>

      {/* Gallery Sections by Category */}
      {categorizedGalleryData.map((category, categoryIndex) => (
        <Section key={categoryIndex} className="py-16 md:py-24 bg-white">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                {category.title}
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {category.images.map((image, imageIndex) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: imageIndex * 0.05 }}
                  className="group cursor-pointer"
                  onClick={() => openLightbox(image.src)}
                >
                  <div className="relative aspect-square overflow-hidden rounded-xl shadow-md group-hover:shadow-lg transition-all duration-300">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                  </div>
                </motion.div>
              ))}
            </div>
          </Container>
        </Section>
      ))}

      {/* Lightbox */}
      <Lightbox
        images={allGalleryImages}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        initialIndex={selectedImageIndex}
      />
    </div>
  );
};

// Add meta tags
export const Head = () => (
  <>
    <title>Gallery - PIPECO GROUP Solutions</title>
    <meta name="description" content="Browse our gallery of water storage products and professional services. High-quality GRP tanks, HDG tanks, and comprehensive installation services." />
  </>
);

export default Gallery;