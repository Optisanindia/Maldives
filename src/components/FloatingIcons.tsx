import { motion } from 'motion/react';

const FloatingIcons = () => {
  const icons = [
    { emoji: '🌺', x: '10%', y: '20%', delay: 0 },
    { emoji: '🐠', x: '80%', y: '15%', delay: 0.5 },
    { emoji: '🌴', x: '15%', y: '70%', delay: 1 },
    { emoji: '🏝️', x: '85%', y: '75%', delay: 1.5 },
    { emoji: '🐬', x: '5%', y: '45%', delay: 2 },
    { emoji: '🍹', x: '90%', y: '40%', delay: 2.5 },
    { emoji: '🌊', x: '25%', y: '10%', delay: 3 },
    { emoji: '⭐', x: '75%', y: '90%', delay: 3.5 },
  ];

  return (
    <>
      {icons.map((icon, index) => (
        <motion.div
          key={index}
          className="fixed pointer-events-none z-10 opacity-20"
          style={{
            left: icon.x,
            top: icon.y,
          }}
          initial={{ scale: 0, rotate: 0 }}
          animate={{
            scale: [0, 1, 1.2, 1],
            rotate: [0, 360],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 4,
            delay: icon.delay,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        >
          <span className="text-4xl drop-shadow-lg">{icon.emoji}</span>
        </motion.div>
      ))}
    </>
  );
};

export default FloatingIcons;