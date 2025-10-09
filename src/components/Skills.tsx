import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import ScrollReveal from "./ScrollReveal";

const Skills = () => {
  const skillCategories = [
    {
      category: "Programing language",
      color: "text-primary",
      skills: [
        { name: "Python", level: 92 },
        { name: "Java", level: 82 },
        { name: "C++", level: 56 },
      ],
    },
    {
      category: "Frontend",
      color: "text-accent-cyan",
      skills: [
        { name: "React", level: 65 },
        { name: "CSS", level: 90 },
      ],
    },
    {
      category: "Backend",
      color: "text-accent-green",
      skills: [
        { name: "Node.js", level: 90 },
        { name: "Express", level: 87 },
      ],
    },
    {
      category: "Tools & Others",
      color: "text-primary",
      skills: [
        { name: "Git", level: 92 },
        { name: "MongoDB", level: 82 },
      ],
    },
  ];

  const techStack = [
    "Python","C++","Java",,"React", "TypeScript", "Node.js", "Python", "SQL", "Git", "Tailwind CSS", "Next.js", "Express", "MongoDB"
  ];

  return (
    <section id="skills" className="min-h-screen flex items-center justify-center px-6 py-20 bg-secondary/30">
      <div className="container mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              My <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Technologies and tools I work with to bring ideas to life
            </p>
          </div>
        </ScrollReveal>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="p-6 bg-card border-border hover:border-primary transition-all duration-300">
                  <h3 className={`text-2xl font-bold mb-6 ${category.color}`}>
                    {category.category}
                  </h3>
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skillIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: skillIndex * 0.1 }}
                      >
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium">{skill.name}</span>
                          <span className="text-sm text-muted-foreground">{skill.level}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-primary to-accent"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: skillIndex * 0.1 }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Tech Stack Tags */}
        <ScrollReveal>
          <div className="text-center">
            <h3 className="text-2xl font-semibold mb-6">Tech Stack</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {techStack.map((tech, index) => (
                <motion.span
                  key={index}
                  className="px-4 py-2 bg-card border border-border rounded-full text-sm cursor-pointer"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{
                    scale: 1.1,
                    borderColor: "hsl(var(--primary))",
                    boxShadow: "0 0 20px hsl(var(--primary) / 0.3)",
                  }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Skills;
