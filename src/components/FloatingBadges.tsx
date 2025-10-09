import { motion } from "framer-motion";

const FloatingBadges = () => {
  const badges = [
    { text: "UI Magic", delay: 0, x: "10%", y: "20%" },
    { text: "Clean Code", delay: 0.2, x: "80%", y: "15%" },
    { text: "Innovation", delay: 0.4, x: "15%", y: "70%" },
    { text: "Performance", delay: 0.6, x: "85%", y: "75%" },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {badges.map((badge, index) => (
        <motion.div
          key={index}
          className="absolute px-4 py-2 bg-primary/10 backdrop-blur-sm border border-primary/30 rounded-full text-sm font-medium text-primary"
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.1, 1],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 4,
            delay: badge.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            left: badge.x,
            top: badge.y,
          }}
        >
          {badge.text}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingBadges;
