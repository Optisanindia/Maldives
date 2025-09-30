import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

const WhyMaldives = () => {
  const reasons = [
    {
      icon: '🏝️',
      title: 'Stunning Scenery',
      description: 'Crystal clear waters and pristine white sand beaches',
      image: 'https://images.unsplash.com/photo-1684214536027-dddc53dd5efa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGJlYWNoJTIwdHVycXVvaXNlJTIwd2F0ZXJ8ZW58MXx8fHwxNzU4OTEzNzg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      gradient: 'from-cyan-400 to-blue-500'
    },
    {
      icon: '🏨',
      title: 'Luxury Villas & Resorts',
      description: 'Overwater bungalows and beachfront luxury',
      image: 'https://images.unsplash.com/photo-1601701119533-fde20cecbf4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGx1eHVyeSUyMHZpbGxhJTIwcG9vbHxlbnwxfHx8fDE3NTg5MTM3OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      gradient: 'from-purple-400 to-pink-500'
    },
    {
      icon: '🐠',
      title: 'Marine Adventures',
      description: 'Vibrant coral reefs and tropical marine life',
      image: 'https://images.unsplash.com/photo-1749041871044-33b8facf4c35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx0cm9waWNhbCUyMGNvcmFsJTIwcmVlZiUyMG1hcmluZSUyMGxpZmV8ZW58MXx8fHwxNzU4OTEzNzkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      gradient: 'from-green-400 to-teal-500'
    },
    {
      icon: '🏄‍♂️',
      title: 'Water Sports',
      description: 'Jet skiing, parasailing, and surfing',
      image: 'https://images.unsplash.com/photo-1619382677319-1286c1233622?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMHdhdGVyJTIwc3BvcnRzJTIwamV0c2tpfGVufDF8fHx8MTc1ODkxMzc4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      gradient: 'from-orange-400 to-red-500'
    },
    {
      icon: '🌌',
      title: 'Bioluminescent Beaches',
      description: 'Magical glowing waters at night',
      image: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGRpdmluZyUyMHVuZGVyd2F0ZXIlMjBmaXNofGVufDF8fHx8MTc1ODkxMzc4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      gradient: 'from-indigo-400 to-purple-600'
    },
    {
      icon: '🍽️',
      title: 'Culinary Experiences',
      description: 'Fresh seafood and tropical cuisine',
      image: 'https://images.unsplash.com/photo-1639415150124-07aac77d812a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGx1eHVyeSUyMHJlc29ydCUyMHNwYXxlbnwxfHx8fDE3NTg5MTM3ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      gradient: 'from-yellow-400 to-orange-500'
    },
    {
      icon: '💑',
      title: 'Romantic Escapes',
      description: 'Perfect honeymoon destination',
      image: 'https://images.unsplash.com/photo-1648538923547-074724ca7a18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMHJvbWFudGljJTIwY291cGxlJTIwYmVhY2h8ZW58MXx8fHwxNzU4OTEzNzg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      gradient: 'from-pink-400 to-rose-500'
    },
    {
      icon: '🧘',
      title: 'Relaxation & Wellness',
      description: 'Spa treatments and yoga sessions',
      image: 'https://images.unsplash.com/photo-1639415150124-07aac77d812a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGx1eHVyeSUyMHJlc29ydCUyMHNwYXxlbnwxfHx8fDE3NTg5MTM3ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      gradient: 'from-emerald-400 to-cyan-500'
    },
    {
      icon: '🎭',
      title: 'Local Culture',
      description: 'Traditional music and dance',
      image: 'https://images.unsplash.com/photo-1720238281730-6247b6d51a3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGxvY2FsJTIwY3VsdHVyZSUyMGRhbmNpbmd8ZW58MXx8fHwxNzU4OTEzNzkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      gradient: 'from-violet-400 to-indigo-500'
    },
    {
      icon: '🌱',
      title: 'Eco-Friendly Tourism',
      description: 'Sustainable and responsible travel',
      image: 'https://images.unsplash.com/photo-1666845523040-16642a476b49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGlzbGFuZCUyMGhvcHBpbmclMjBib2F0fGVufDF8fHx8MTc1ODkxMzc5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      gradient: 'from-lime-400 to-green-500'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-cyan-50 via-white to-teal-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
          <pattern id="waves" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M0 10 Q 5 0 10 10 T 20 10" stroke="currentColor" strokeWidth="0.5" fill="none"/>
          </pattern>
          <rect width="100" height="100" fill="url(#waves)"/>
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="text-4xl">🏝️</span>
            <h2 className="text-5xl md:text-6xl bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent inline-block">
              Why Visit Maldives?
            </h2>
            <span className="text-4xl">🌺</span>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover what makes the Maldives the world's most coveted tropical paradise
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="group cursor-pointer"
            >
              <Card className="h-full overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={reason.image}
                    alt={reason.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${reason.gradient} opacity-0 group-hover:opacity-60 transition-opacity duration-500`}></div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                    <span className="text-2xl">{reason.icon}</span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl mb-2 text-gray-800 group-hover:text-white transition-colors duration-500">
                    {reason.title}
                  </h3>
                  <p className="text-gray-600 group-hover:text-white/90 transition-colors duration-500">
                    {reason.description}
                  </p>
                </CardContent>
                <div className={`absolute inset-0 bg-gradient-to-r ${reason.gradient} opacity-0 group-hover:opacity-95 transition-opacity duration-500 -z-10`}></div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyMaldives;