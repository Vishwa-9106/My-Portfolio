import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Briefcase, GraduationCap } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const Experience = () => {
  const experiences = [
    {
      title: "Full Stack Development",
      company: "Learnlogicify Technologies",
      period: "jun 2025 - jul 2025",
      location: "Coimbatore, India",
      description: "Completed a Full Stack Development internship at Learnlogicify Technologies from June to July 2025. Gained hands-on experience in both front-end and back-end technologies for web development. Built a fully functional e-commerce website for selling dresses, implementing features like product listing, cart, and checkout.",
      achievements: [
        "Built responsive React applications",
      ],
    },
  ];

  const education = [
    {
      degree: "B.Tech artificial intelligence and data science",
      institution: "KIT - kalaignar karunanidhi institute of technology",
      period: "2023 - 2027",
      gpa: "7.86/10",
      description: "Focus on Data Structures, Algorithms, and Database Systems",
    },
    {
      degree: "12th - ComputerScience",
      institution: "JKKN MATRICULATION HIGHER SECONDARY SCHOOL",
      period: "2021 - 2022",
      gpa: "463/600",
      description: "Focus on Computer science",
    },
  ];

  return (
    <section id="experience" className="min-h-screen flex items-center justify-center px-6 py-20 bg-secondary/30">
      <div className="container mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Experience & <span className="gradient-text">Education</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              My professional journey and academic background
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience */}
          <div className="space-y-8">
            <ScrollReveal direction="left">
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="text-primary" size={32} />
                <h3 className="text-3xl font-bold">Work Experience</h3>
              </div>
            </ScrollReveal>

            {experiences.map((exp, index) => (
              <ScrollReveal key={index} delay={index * 0.1} direction="left">
                <motion.div
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="p-6 bg-card border-border hover:border-primary transition-all duration-300 relative overflow-hidden group">
                    <motion.div
                      className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-accent origin-top"
                      initial={{ scaleY: 0 }}
                      whileHover={{ scaleY: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                    
                    <div className="space-y-3">
                      <div>
                        <h4 className="text-xl font-bold">{exp.title}</h4>
                        <p className="text-primary font-semibold">{exp.company}</p>
                      </div>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span>{exp.period}</span>
                        <span>•</span>
                        <span>{exp.location}</span>
                      </div>

                      <p className="text-foreground/80">{exp.description}</p>

                      <ul className="space-y-2 mt-4">
                        {exp.achievements.map((achievement, idx) => (
                          <motion.li
                            key={idx}
                            className="text-sm text-muted-foreground flex items-start gap-2"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                          >
                            <span className="text-accent mt-1">▸</span>
                            <span>{achievement}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-8">
            <ScrollReveal direction="right">
              <div className="flex items-center gap-3 mb-6">
                <GraduationCap className="text-accent" size={32} />
                <h3 className="text-3xl font-bold">Education</h3>
              </div>
            </ScrollReveal>

            {education.map((edu, index) => (
              <ScrollReveal key={index} delay={index * 0.1} direction="right">
                <motion.div
                  whileHover={{ x: -10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="p-6 bg-card border-border hover:border-accent transition-all duration-300 relative overflow-hidden group">
                    <motion.div
                      className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-accent to-accent-green origin-top"
                      initial={{ scaleY: 0 }}
                      whileHover={{ scaleY: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                    
                    <div className="space-y-3">
                      <div>
                        <h4 className="text-xl font-bold">{edu.degree}</h4>
                        <p className="text-accent font-semibold">{edu.institution}</p>
                      </div>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span>{edu.period}</span>
                        <span>•</span>
                        <span>GPA: {edu.gpa}</span>
                      </div>

                      <p className="text-foreground/80">{edu.description}</p>
                    </div>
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

export default Experience;
