import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const Experiences = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const experiences = [
    {
      icon: '🤿',
      title: 'Snorkeling',
      description: 'Explore vibrant coral reefs teeming with tropical fish',
      image: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGRpdmluZyUyMHVuZGVyd2F0ZXIlMjBmaXNofGVufDF8fHx8MTc1ODkxMzc4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      price: 'From $85',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '🐢',
      title: 'Diving',
      description: 'Dive deep into crystal waters with manta rays and whale sharks',
      image: 'https://images.unsplash.com/photo-1749041871044-33b8facf4c35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx0cm9waWNhbCUyMGNvcmFsJTIwcmVlZiUyMG1hcmluZSUyMGxpZmV8ZW58MXx8fHwxNzU4OTEzNzkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      price: 'From $120',
      gradient: 'from-teal-500 to-emerald-500'
    },
    {
      icon: '🏄‍♀️',
      title: 'Water Sports',
      description: 'Jet skiing, windsurfing, and parasailing adventures',
      image: 'https://images.unsplash.com/photo-1619382677319-1286c1233622?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMHdhdGVyJTIwc3BvcnRzJTIwamV0c2tpfGVufDF8fHx8MTc1ODkxMzc4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      price: 'From $150',
      gradient: 'from-orange-500 to-pink-500'
    },
    {
      icon: '💆‍♀️',
      title: 'Spa & Wellness',
      description: 'Rejuvenating treatments in overwater spa pavilions',
      image: 'https://images.unsplash.com/photo-1639415150124-07aac77d812a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGx1eHVyeSUyMHJlc29ydCUyMHNwYXxlbnwxfHx8fDE3NTg5MTM3ODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      price: 'From $200',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: '🚤',
      title: 'Island Hopping',
      description: 'Discover pristine islands and hidden lagoons',
      image: 'https://images.unsplash.com/photo-1666845523040-16642a476b49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGlzbGFuZCUyMGhvcHBpbmclMjBib2F0fGVufDF8fHx8MTc1ODkxMzc5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      price: 'From $180',
      gradient: 'from-cyan-500 to-blue-500'
    },
    {
      icon: '🎶',
      title: 'Local Culture',
      description: 'Traditional music, dance, and cultural experiences',
      image: 'https://images.unsplash.com/photo-1720238281730-6247b6d51a3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGxvY2FsJTIwY3VsdHVyZSUyMGRhbmNpbmd8ZW58MXx8fHwxNzU4OTEzNzkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      price: 'From $65',
      gradient: 'from-yellow-500 to-orange-500'
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.max(1, experiences.length - 2));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + Math.max(1, experiences.length - 2)) % Math.max(1, experiences.length - 2));
  };

  return (
    <section className="py-20 bg-gradient-to-br from-teal-900 via-cyan-900 to-blue-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-cyan-300/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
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
            <span className="text-4xl">🌊</span>
            <h2 className="text-5xl md:text-6xl text-white">
              Unforgettable
              <span className="block bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent">
                Experiences
              </span>
            </h2>
            <span className="text-4xl">✨</span>
          </div>
          <p className="text-xl text-cyan-100 max-w-2xl mx-auto">
            Adventure awaits in every corner of paradise
          </p>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{ x: -currentIndex * (window.innerWidth > 768 ? 400 : 320) }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {experiences.map((experience, index) => (
                <motion.div
                  key={index}
                  className="flex-shrink-0 w-80 md:w-96"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full overflow-hidden border-0 shadow-2xl bg-white/95 backdrop-blur-sm group cursor-pointer">
                    <div className="relative overflow-hidden">
                      <ImageWithFallback
                        src={experience.image}
                        alt={experience.title}
                        className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-r ${experience.gradient} opacity-0 group-hover:opacity-60 transition-opacity duration-500`}></div>
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                        <span className="text-2xl">{experience.icon}</span>
                      </div>
                      <div className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full shadow-lg">
                        <span className="text-sm font-semibold">{experience.price}</span>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-2xl mb-3 text-gray-800">
                        {experience.title}
                      </h3>
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {experience.description}
                      </p>
                      <Button 
                        className={`w-full bg-gradient-to-r ${experience.gradient} hover:shadow-lg text-white border-0 transition-all duration-300 hover:scale-105`}
                      >
                        Book Experience
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 gap-2">
          {[...Array(Math.max(1, experiences.length - 2))].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-cyan-300 w-8' 
                  : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experiences;