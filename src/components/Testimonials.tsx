import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Avatar } from './ui/avatar';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah & Michael Johnson',
      location: 'New York, USA',
      rating: 5,
      text: 'Our honeymoon in the Maldives was absolutely magical! The overwater villa, the crystal-clear waters, and the incredible service made it the trip of a lifetime.',
      avatar: '💑',
      trip: 'Honeymoon • 7 days',
      highlight: 'Overwater Villa',
      gradient: 'from-pink-400 to-rose-500'
    },
    {
      name: 'David Chen',
      location: 'Singapore',
      rating: 5,
      text: 'The diving experience was phenomenal! Swimming with manta rays and whale sharks was a dream come true. The marine biodiversity is unbelievable.',
      avatar: '🤿',
      trip: 'Solo Adventure • 10 days',
      highlight: 'Diving Experience',
      gradient: 'from-blue-400 to-cyan-500'
    },
    {
      name: 'Emma Thompson',
      location: 'London, UK',
      rating: 5,
      text: 'Pure paradise! The spa treatments, the private beach, and the sunset views from our villa were incredible. Already planning our next visit!',
      avatar: '🧘‍♀️',
      trip: 'Wellness Retreat • 5 days',
      highlight: 'Spa & Wellness',
      gradient: 'from-emerald-400 to-teal-500'
    },
    {
      name: 'The Rodriguez Family',
      location: 'Madrid, Spain',
      rating: 5,
      text: 'Perfect family vacation! The kids loved snorkeling and the dolphin excursions. The resort staff was amazing with children. Unforgettable memories!',
      avatar: '👨‍👩‍👧‍👦',
      trip: 'Family Vacation • 8 days',
      highlight: 'Family Activities',
      gradient: 'from-orange-400 to-yellow-500'
    },
    {
      name: 'Lisa Park',
      location: 'Seoul, South Korea',
      rating: 5,
      text: 'The bioluminescent beach at night was absolutely breathtaking! Like swimming in a sea of stars. The photography opportunities were endless.',
      avatar: '📸',
      trip: 'Photography Tour • 6 days',
      highlight: 'Bioluminescent Beach',
      gradient: 'from-purple-400 to-indigo-500'
    },
    {
      name: 'James & Patricia Wilson',
      location: 'Sydney, Australia',
      rating: 5,
      text: 'Celebrated our 25th anniversary here and it exceeded all expectations. The private island experience and the underwater restaurant were phenomenal!',
      avatar: '💍',
      trip: 'Anniversary • 9 days',
      highlight: 'Private Island',
      gradient: 'from-violet-400 to-purple-500'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-cyan-50 via-blue-50 to-teal-50 relative overflow-hidden">
      {/* Floating Reaction Emojis */}
      <div className="absolute inset-0 pointer-events-none">
        {['✨', '❤️', '🌊', '🏝️', '⭐', '💫'].map((emoji, index) => (
          <motion.div
            key={index}
            className="absolute opacity-20"
            style={{
              left: `${15 + index * 15}%`,
              top: `${20 + (index % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 360],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 4 + index,
              repeat: Infinity,
              delay: index * 0.5,
              ease: "easeInOut",
            }}
          >
            <span className="text-4xl">{emoji}</span>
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
            <span className="text-4xl">💬</span>
            <h2 className="text-5xl md:text-6xl bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent">
              What Our
              <span className="block">Guests Say</span>
            </h2>
            <span className="text-4xl">🌟</span>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real stories from travelers who discovered paradise
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateY: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
              }}
              className="group cursor-pointer"
            >
              <Card className="h-full overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm relative">
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                <CardContent className="p-6 relative z-10">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 + i * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-gray-700 mb-6 leading-relaxed italic relative">
                    <span className="text-4xl text-cyan-300 absolute -top-2 -left-1">"</span>
                    <p className="pl-6">{testimonial.text}</p>
                    <span className="text-4xl text-cyan-300 absolute -bottom-4 right-0">"</span>
                  </blockquote>

                  {/* Highlight Badge */}
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${testimonial.gradient} text-white text-sm mb-4 shadow-lg`}>
                    <span>✨</span>
                    <span>{testimonial.highlight}</span>
                  </div>

                  {/* Author Info */}
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Avatar className="w-12 h-12 bg-gradient-to-br from-cyan-100 to-teal-100 flex items-center justify-center shadow-lg">
                        <span className="text-2xl">{testimonial.avatar}</span>
                      </Avatar>
                      <motion.div
                        className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 group-hover:text-gray-900">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-500">{testimonial.location}</p>
                      <p className="text-xs text-cyan-600 font-medium">{testimonial.trip}</p>
                    </div>
                  </div>

                  {/* Floating Reaction */}
                  <motion.div
                    className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    animate={{ 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  >
                    <span className="text-2xl">❤️</span>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 max-w-2xl mx-auto">
            <div className="flex justify-center items-center gap-2 mb-4">
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                ⭐
              </motion.span>
              <h3 className="text-2xl bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent">
                Join 50,000+ Happy Travelers
              </h3>
              <motion.span
                animate={{ rotate: -360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                ✨
              </motion.span>
            </div>
            <p className="text-gray-600 mb-6">
              Ready to create your own unforgettable memories in paradise?
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
            >
              Share Your Story ✍️
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;