import { motion } from 'motion/react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

const HeroSection = () => {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1620483829646-8fb1d8162108?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMG92ZXJ3YXRlciUyMHZpbGxhJTIwc3Vuc2V0fGVufDF8fHx8MTc1ODkxMzc4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Maldives Overwater Villa"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/20 via-transparent to-teal-900/40"></div>
      </div>

      {/* Floating Tropical Icons */}
      <div className="absolute inset-0 pointer-events-none">
        {[
          { emoji: '🌴', x: '15%', y: '25%', delay: 0 },
          { emoji: '🏝️', x: '85%', y: '20%', delay: 0.8 },
          { emoji: '🐠', x: '10%', y: '60%', delay: 1.6 },
          { emoji: '🐬', x: '80%', y: '70%', delay: 2.4 },
          { emoji: '🍹', x: '20%', y: '80%', delay: 3.2 },
        ].map((icon, index) => (
          <motion.div
            key={index}
            className="absolute"
            style={{ left: icon.x, top: icon.y }}
            initial={{ scale: 0, opacity: 0, rotate: -180 }}
            animate={{
              scale: [0, 1.2, 1],
              opacity: [0, 0.8, 0.6],
              rotate: [0, 360],
              y: [0, -10, 0],
            }}
            transition={{
              duration: 3,
              delay: icon.delay,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          >
            <span className="text-5xl drop-shadow-2xl filter brightness-110">
              {icon.emoji}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 h-full flex items-center justify-center text-center px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mb-8"
          >
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 drop-shadow-2xl">
              Discover
              <span className="block bg-gradient-to-r from-cyan-300 via-teal-200 to-blue-300 bg-clip-text text-transparent">
                Paradise
              </span>
            </h1>
            <p className="text-2xl md:text-3xl text-white/90 mb-2 drop-shadow-lg">
              Maldives Awaits
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="mb-8"
          >
            <div className="flex flex-wrap items-center justify-center gap-4 text-lg md:text-xl text-white/80">
              <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                ✨ Luxury
              </span>
              <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                🌊 Adventure
              </span>
              <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                💑 Romance
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white px-8 py-3 text-lg rounded-full border-0 shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 hover:scale-105"
            >
              ✨ Explore Resorts
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 px-8 py-3 text-lg rounded-full shadow-2xl hover:scale-105 transition-all duration-300"
            >
              🌊 Plan Your Trip
            </Button>
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white px-8 py-3 text-lg rounded-full border-0 shadow-2xl hover:shadow-pink-500/25 transition-all duration-300 hover:scale-105"
            >
              🔥 Book Now
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/70"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center">
          <span className="text-sm mb-2">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <motion.div
              className="w-1 h-3 bg-white/60 rounded-full mt-2"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;