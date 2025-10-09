import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Code2, Rocket, Target, Users } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Clean Code",
      description: "Writing maintainable and scalable solutions",
    },
    {
      icon: Rocket,
      title: "Innovation",
      description: "Exploring cutting-edge technologies",
    },
    {
      icon: Target,
      title: "Goal-Oriented",
      description: "Delivering results that matter",
    },
    {
      icon: Users,
      title: "Team Player",
      description: "Collaborating for success",
    },
  ];

  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="container mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Passionate developer with a mission to build exceptional digital experiences
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="left">
            <div className="space-y-6">
              <p className="text-lg text-foreground/90 leading-relaxed">
              Hello! I’m  passionate web developer and problem solver skilled in Python, React, and SQL. I love building responsive and efficient web applications that deliver great user experiences and practical solutions. With a strong interest in AI, innovation, and ethical technology, I strive to use my technical skills to make a positive impact.
              </p>
              <p className="text-lg text-foreground/90 leading-relaxed">
              I focus on writing clean, maintainable code and continuously learning new tools and frameworks. My goal is to grow as a full-stack developer, tackling challenges with creativity and logic to create meaningful, real-world solutions through technology.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.1} direction="right">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="p-6 bg-card border-border hover:border-primary transition-all duration-300 hover:glow-effect cursor-pointer h-full">
                    <motion.div
                      initial={{ rotate: 0 }}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <item.icon className="w-8 h-8 text-primary mb-4" />
                    </motion.div>
                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </Card>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
