import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Star, MapPin, Users, Wifi } from 'lucide-react';
import { useState } from 'react';

const Accommodations = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Overwater Villas', 'Private Islands', 'Luxury Resorts', 'Eco-Friendly'];

  const accommodations = [
    {
      name: 'Soneva Jani',
      type: 'Overwater Villas',
      image: 'https://images.unsplash.com/photo-1620483829646-8fb1d8162108?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMG92ZXJ3YXRlciUyMHZpbGxhJTIwc3Vuc2V0fGVufDF8fHx8MTc1ODkxMzc4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.9,
      price: '$2,500',
      location: 'Noonu Atoll',
      guests: '8 guests',
      features: ['Private Pool', 'Butler Service', 'Observatory'],
      description: 'Luxurious overwater villas with retractable roofs for stargazing',
      gradient: 'from-blue-500 to-cyan-500',
      badge: 'Most Popular'
    },
    {
      name: 'Conrad Maldives',
      type: 'Private Islands',
      image: 'https://images.unsplash.com/photo-1601701119533-fde20cecbf4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGx1eHVyeSUyMHZpbGxhJTIwcG9vbHxlbnwxfHx8fDE3NTg5MTM3OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.8,
      price: '$1,800',
      location: 'South Ari Atoll',
      guests: '6 guests',
      features: ['Private Beach', 'Spa', 'Diving Center'],
      description: 'Twin-island resort with underwater dining',
      gradient: 'from-purple-500 to-pink-500',
      badge: 'Luxury'
    },
    {
      name: 'COMO Cocoa Island',
      type: 'Eco-Friendly',
      image: 'https://images.unsplash.com/photo-1666845523040-16642a476b49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGlzbGFuZCUyMGhvcHBpbmclMjBib2F0fGVufDF8fHx8MTc1ODkxMzc5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.7,
      price: '$1,200',
      location: 'South Malé Atoll',
      guests: '4 guests',
      features: ['Eco-Luxury', 'Yoga', 'Snorkeling'],
      description: 'Sustainable luxury with dhoni-inspired suites',
      gradient: 'from-green-500 to-teal-500',
      badge: 'Eco-Friendly'
    },
    {
      name: 'St. Regis Maldives',
      type: 'Luxury Resorts',
      image: 'https://images.unsplash.com/photo-1639415150124-07aac77d812a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGx1eHVyeSUyMHJlc29ydCUyMHNwYXxlbnwxfHx8fDE3NTg5MTM3ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.9,
      price: '$3,200',
      location: 'Vommuli Island',
      guests: '10 guests',
      features: ['Butler Service', 'Private Jet', 'Michelin Dining'],
      description: 'Ultra-luxury resort with bespoke experiences',
      gradient: 'from-orange-500 to-red-500',
      badge: 'Ultra Luxury'
    },
    {
      name: 'Anantara Kihavah',
      type: 'Overwater Villas',
      image: 'https://images.unsplash.com/photo-1684214536027-dddc53dd5efa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg3Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGJlYWNoJTIwdHVycXVvaXNlJTIwd2F0ZXJ8ZW58MXx8fHwxNzU4OTEzNzg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.8,
      price: '$2,000',
      location: 'Baa Atoll',
      guests: '6 guests',
      features: ['Glass Floor', 'Sea.Fire.Salt.Sky', 'Manta Rays'],
      description: 'UNESCO Biosphere Reserve location with world-class dining',
      gradient: 'from-cyan-500 to-blue-500',
      badge: 'Award Winner'
    },
    {
      name: 'Gili Lankanfushi',
      type: 'Eco-Friendly',
      image: 'https://images.unsplash.com/photo-1648538923547-074724ca7a18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMHJvbWFudGljJTIwY291cGxlJTIwYmVhY2h8ZW58MXx8fHwxNzU4OTEzNzg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 4.7,
      price: '$1,500',
      location: 'North Malé Atoll',
      guests: '8 guests',
      features: ['No Shoes No News', 'Sustainable', 'Crusoe Residences'],
      description: 'Rustic luxury with no-shoes policy and eco-consciousness',
      gradient: 'from-emerald-500 to-green-500',
      badge: 'Sustainable'
    }
  ];

  const filteredAccommodations = activeFilter === 'All' 
    ? accommodations 
    : accommodations.filter(acc => acc.type === activeFilter);

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-cyan-50 to-teal-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              rotate: 360,
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <span className="text-6xl text-cyan-500">🏝️</span>
          </motion.div>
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
            <span className="text-4xl">🏨</span>
            <h2 className="text-5xl md:text-6xl bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Luxury
              <span className="block">Accommodations</span>
            </h2>
            <span className="text-4xl">✨</span>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From overwater villas to private islands, find your perfect paradise
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <Button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              variant={activeFilter === filter ? "default" : "outline"}
              className={`px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-lg hover:shadow-cyan-500/25'
                  : 'border-2 border-cyan-200 text-cyan-700 hover:border-cyan-400 hover:bg-cyan-50'
              }`}
            >
              {filter}
            </Button>
          ))}
        </motion.div>

        {/* Accommodations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAccommodations.map((accommodation, index) => (
            <motion.div
              key={accommodation.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, rotateY: 2 }}
              className="group cursor-pointer"
            >
              <Card className="h-full overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-white/90 backdrop-blur-sm">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={accommodation.image}
                    alt={accommodation.name}
                    className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${accommodation.gradient} opacity-0 group-hover:opacity-40 transition-opacity duration-500`}></div>
                  
                  {/* Badge */}
                  <div className="absolute top-4 left-4">
                    <Badge className={`bg-gradient-to-r ${accommodation.gradient} text-white border-0 shadow-lg`}>
                      {accommodation.badge}
                    </Badge>
                  </div>

                  {/* Rating */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 shadow-lg">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold">{accommodation.rating}</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="absolute bottom-4 right-4 bg-emerald-500 text-white px-4 py-2 rounded-full shadow-lg">
                    <span className="font-semibold">{accommodation.price}/night</span>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-2xl mb-2 text-gray-800">
                    {accommodation.name}
                  </h3>
                  
                  <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{accommodation.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{accommodation.guests}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {accommodation.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {accommodation.features.map((feature) => (
                      <Badge key={feature} variant="secondary" className="text-xs bg-cyan-100 text-cyan-700">
                        {feature}
                      </Badge>
                    ))}
                  </div>

                  <Button className={`w-full bg-gradient-to-r ${accommodation.gradient} hover:shadow-lg text-white border-0 transition-all duration-300 hover:scale-105`}>
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Accommodations;