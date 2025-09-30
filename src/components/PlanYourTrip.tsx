import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar, Users, MapPin, Sparkles, Heart, Camera } from 'lucide-react';
import { useState } from 'react';

const PlanYourTrip = () => {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);

  const packages = [
    {
      id: 'luxury',
      title: 'Luxury Escape',
      price: '$4,999',
      duration: '7 days',
      icon: '✨',
      features: ['Overwater Villa', 'Private Butler', 'Seaplane Transfers', 'Michelin Dining'],
      gradient: 'from-purple-500 to-pink-500',
      popular: true
    },
    {
      id: 'honeymoon',
      title: 'Romantic Honeymoon',
      price: '$3,499',
      duration: '6 days',
      icon: '💑',
      features: ['Couples Villa', 'Spa Treatments', 'Sunset Cruise', 'Private Dinners'],
      gradient: 'from-pink-500 to-rose-500',
      popular: false
    },
    {
      id: 'adventure',
      title: 'Family Adventure',
      price: '$2,999',
      duration: '8 days',
      icon: '👨‍👩‍👧‍👦',
      features: ['Family Villas', 'Kids Club', 'Dolphin Tours', 'Snorkeling Gear'],
      gradient: 'from-orange-500 to-yellow-500',
      popular: false
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-teal-900 via-cyan-900 to-blue-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-300/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 2, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0 pointer-events-none">
        {[
          { emoji: '🌺', x: '10%', y: '15%' },
          { emoji: '🏝️', x: '85%', y: '20%' },
          { emoji: '🐠', x: '15%', y: '75%' },
          { emoji: '✈️', x: '80%', y: '80%' },
        ].map((icon, index) => (
          <motion.div
            key={index}
            className="absolute opacity-20"
            style={{ left: icon.x, top: icon.y }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              delay: index * 1.5,
              ease: "easeInOut",
            }}
          >
            <span className="text-6xl">{icon.emoji}</span>
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="text-5xl"
            >
              🌏
            </motion.span>
            <h2 className="text-5xl md:text-7xl text-white">
              Your Maldives Journey
              <span className="block bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent">
                Starts Here
              </span>
            </h2>
            <motion.span
              animate={{ rotate: -360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="text-5xl"
            >
              ✨
            </motion.span>
          </div>
          
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, type: "spring" }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-8 py-3 rounded-full inline-flex items-center gap-2 shadow-2xl hover:shadow-pink-500/25 mb-6"
          >
            <Sparkles className="w-5 h-5" />
            <span className="text-lg">Limited Slots - Book Now!</span>
            <Sparkles className="w-5 h-5" />
          </motion.div>
          
          <p className="text-xl text-cyan-100 max-w-2xl mx-auto">
            Choose your perfect package and let us create memories that last a lifetime
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Package Selection */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl text-white mb-8 flex items-center gap-3">
              <Heart className="w-8 h-8 text-pink-400" />
              Choose Your Adventure
            </h3>
            
            <div className="space-y-6">
              {packages.map((pkg, index) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedPackage(pkg.id)}
                  className={`cursor-pointer transition-all duration-300 ${
                    selectedPackage === pkg.id ? 'scale-102' : ''
                  }`}
                >
                  <Card className={`overflow-hidden border-2 transition-all duration-300 ${
                    selectedPackage === pkg.id 
                      ? 'border-cyan-400 shadow-2xl shadow-cyan-500/25' 
                      : 'border-white/20 hover:border-white/40'
                  } bg-white/10 backdrop-blur-md`}>
                    <CardContent className="p-6 relative">
                      {pkg.popular && (
                        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm shadow-lg">
                          🔥 Most Popular
                        </div>
                      )}
                      
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${pkg.gradient} flex items-center justify-center text-2xl shadow-lg`}>
                            {pkg.icon}
                          </div>
                          <div>
                            <h4 className="text-xl text-white font-semibold">{pkg.title}</h4>
                            <p className="text-cyan-200">{pkg.duration}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl text-white font-bold">{pkg.price}</div>
                          <div className="text-cyan-200 text-sm">per person</div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2">
                        {pkg.features.map((feature, i) => (
                          <div key={i} className="flex items-center gap-2 text-cyan-100 text-sm">
                            <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                      
                      {selectedPackage === pkg.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-4 pt-4 border-t border-white/20"
                        >
                          <div className="flex items-center gap-2 text-green-300">
                            <motion.span
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 1, repeat: Infinity }}
                            >
                              ✓
                            </motion.span>
                            <span className="text-sm">Selected - Complete booking below</span>
                          </div>
                        </motion.div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl text-white mb-8 flex items-center gap-3">
              <Camera className="w-8 h-8 text-cyan-400" />
              Book Your Paradise
            </h3>
            
            <Card className="bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl">
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName" className="text-white mb-2 block">First Name</Label>
                      <Input 
                        id="firstName"
                        placeholder="John"
                        className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:border-cyan-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName" className="text-white mb-2 block">Last Name</Label>
                      <Input 
                        id="lastName"
                        placeholder="Doe"
                        className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:border-cyan-400"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="text-white mb-2 block">Email Address</Label>
                    <Input 
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:border-cyan-400"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-white mb-2 block flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Check-in Date
                      </Label>
                      <Input 
                        type="date"
                        className="bg-white/20 border-white/30 text-white focus:border-cyan-400"
                      />
                    </div>
                    <div>
                      <Label className="text-white mb-2 block flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Guests
                      </Label>
                      <Select>
                        <SelectTrigger className="bg-white/20 border-white/30 text-white">
                          <SelectValue placeholder="Select guests" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 Guest</SelectItem>
                          <SelectItem value="2">2 Guests</SelectItem>
                          <SelectItem value="3">3 Guests</SelectItem>
                          <SelectItem value="4">4 Guests</SelectItem>
                          <SelectItem value="5+">5+ Guests</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-white mb-2 block flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      Preferred Resort Area
                    </Label>
                    <Select>
                      <SelectTrigger className="bg-white/20 border-white/30 text-white">
                        <SelectValue placeholder="Select area" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="north-male">North Malé Atoll</SelectItem>
                        <SelectItem value="south-male">South Malé Atoll</SelectItem>
                        <SelectItem value="ari">Ari Atoll</SelectItem>
                        <SelectItem value="baa">Baa Atoll</SelectItem>
                        <SelectItem value="noonu">Noonu Atoll</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  {selectedPackage && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="bg-cyan-500/20 rounded-lg p-4 border border-cyan-400/30"
                    >
                      <div className="flex items-center gap-2 text-cyan-200 mb-2">
                        <Sparkles className="w-4 h-4" />
                        <span className="text-sm">Selected Package</span>
                      </div>
                      <div className="text-white font-semibold">
                        {packages.find(p => p.id === selectedPackage)?.title}
                      </div>
                    </motion.div>
                  )}
                  
                  <div className="pt-4">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button 
                        type="submit"
                        size="lg"
                        className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white text-lg py-4 rounded-full shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300"
                      >
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="mr-2"
                        >
                          ✨
                        </motion.span>
                        Book My Dream Trip
                        <motion.span
                          animate={{ rotate: -360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="ml-2"
                        >
                          🌴
                        </motion.span>
                      </Button>
                    </motion.div>
                  </div>
                  
                  <p className="text-cyan-200 text-center text-sm">
                    🔒 Secure booking • 💳 Flexible payment options • 🎯 Best price guarantee
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PlanYourTrip;