import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';
import { X } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: 'https://images.unsplash.com/photo-1620483829646-8fb1d8162108?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMG92ZXJ3YXRlciUyMHZpbGxhJTIwc3Vuc2V0fGVufDF8fHx8MTc1ODkxMzc4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Overwater Villa Sunset',
      title: 'Sunset Paradise',
      span: 'col-span-2 row-span-2'
    },
    {
      src: 'https://images.unsplash.com/photo-1684214536027-dddc53dd5efa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGJlYWNoJTIwdHVycXVvaXNlJTIwd2F0ZXJ8ZW58MXx8fHwxNzU4OTEzNzg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Crystal Clear Waters',
      title: 'Turquoise Dreams',
      span: 'col-span-1 row-span-1'
    },
    {
      src: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGRpdmluZyUyMHVuZGVyd2F0ZXIlMjBmaXNofGVufDF8fHx8MTc1ODkxMzc4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Underwater Paradise',
      title: 'Marine Wonderland',
      span: 'col-span-1 row-span-1'
    },
    {
      src: 'https://images.unsplash.com/photo-1648538923547-074724ca7a18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMHJvbWFudGljJTIwY291cGxlJTIwYmVhY2h8ZW58MXx8fHwxNzU4OTEzNzg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Romantic Beach',
      title: 'Romance & Love',
      span: 'col-span-1 row-span-2'
    },
    {
      src: 'https://images.unsplash.com/photo-1601701119533-fde20cecbf4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGx1eHVyeSUyMHZpbGxhJTIwcG9vbHxlbnwxfHx8fDE3NTg5MTM3OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Luxury Pool Villa',
      title: 'Ultimate Luxury',
      span: 'col-span-2 row-span-1'
    },
    {
      src: 'https://images.unsplash.com/photo-1749041871044-33b8facf4c35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx0cm9waWNhbCUyMGNvcmFsJTIwcmVlZiUyMG1hcmluZSUyMGxpZmV8ZW58MXx8fHwxNzU4OTEzNzkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Coral Reef',
      title: 'Vibrant Reefs',
      span: 'col-span-1 row-span-1'
    },
    {
      src: 'https://images.unsplash.com/photo-1666845523040-16642a476b49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGlzbGFuZCUyMGhvcHBpbmclMjBib2F0fGVufDF8fHx8MTc1ODkxMzc5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Island Hopping',
      title: 'Island Adventures',
      span: 'col-span-1 row-span-1'
    },
    {
      src: 'https://images.unsplash.com/photo-1639415150124-07aac77d812a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGx1eHVyeSUyMHJlc29ydCUyMHNwYXxlbnwxfHx8fDE3NTg5MTM3ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Spa Treatment',
      title: 'Serene Wellness',
      span: 'col-span-2 row-span-1'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-slate-800 to-cyan-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-300/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-4xl">📸</span>
            <h2 className="text-5xl md:text-6xl text-white">
              Paradise
              <span className="block bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent">
                Gallery
              </span>
            </h2>
            <span className="text-4xl">🌺</span>
          </div>
          <p className="text-xl text-cyan-100 max-w-2xl mx-auto">
            Immerse yourself in the breathtaking beauty of the Maldives
          </p>
        </motion.div>

        {/* Masonry Gallery */}
        <div className="grid grid-cols-4 gap-4 max-w-6xl mx-auto">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              className={`${image.span} relative group cursor-pointer overflow-hidden rounded-2xl shadow-2xl`}
              onClick={() => setSelectedImage(image.src)}
            >
              <ImageWithFallback
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <h3 className="text-xl font-semibold mb-1">{image.title}</h3>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                  <span className="text-sm text-cyan-200">Click to view</span>
                </div>
              </div>
              
              {/* Floating Elements */}
              <motion.div
                className="absolute top-4 right-4 text-2xl opacity-0 group-hover:opacity-60"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                ✨
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Floating Action Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-cyan-200 text-lg mb-4">
            ✨ Click any image to explore in full detail
          </p>
          <div className="flex justify-center items-center gap-2 text-cyan-300">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🌊
            </motion.span>
            <span className="text-sm">Swipe through paradise</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >
              🏝️
            </motion.span>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            className="relative max-w-4xl max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <ImageWithFallback
              src={selectedImage}
              alt="Gallery Image"
              className="w-full h-full object-contain rounded-lg shadow-2xl"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300 hover:scale-110"
            >
              <X size={24} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Gallery;