import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const Projects = () => {
  const projects = [
    {
      title: "Cookie",
      description: "A user-friendly website that allows easy booking of domestic workers for services like cooking, house cleaning,bathroom sanitation, laundry, and dishwashing.",
      tags: ["React", "MongoDB", "MERNstack"],
      code:"https://github.com/Vishwa-9106/cookie",
      live:"https://cookie-rho-ivory.vercel.app",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      title: "WorkPay",
      description: "WorkPay helps you manage your workforce, track daily production, and automate accurate payouts with clear, real‑time insights.                                                                                         ",
      tags: ["React","Node.js","MongoDB"],
      code:"https://github.com/Vishwa-9106/WorkPay",
      live:"https://workpay.vercel.app/",
      gradient: "from-cyan-500 to-blue-500",
    },
    {
      title: "MediaMind",
      description: "MediaMind is a platform that helps you manage your media content and track your media production.                                                                                         ",
      tags: ["React","Node.js","MongoDB","Gemini Api","Supabase"],
      code:"https://github.com/Vishwa-9106/MediaMind-AI",
      live:"https://mediamind.vercel.app/",
      gradient: "from-cyan-500 to-blue-500",
    },
  ];

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="container mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A showcase of my recent work and personal projects
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="group relative overflow-hidden bg-card border-border hover:border-primary transition-all duration-300 cursor-pointer">
                  {/* Gradient Background */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10`}
                    whileHover={{ opacity: 0.2 }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  <div className="relative p-6 space-y-4">
                    <motion.h3
                      className="text-2xl font-bold"
                      whileHover={{ x: 10 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <span className="group-hover:gradient-text transition-all">
                        {project.title}
                      </span>
                    </motion.h3>
                    <p className="text-muted-foreground">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <motion.span
                          key={tagIndex}
                          className="px-3 py-1 bg-secondary text-sm rounded-full"
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: tagIndex * 0.1 }}
                          whileHover={{ scale: 1.1 }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                        asChild
                      >
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Live Demo
                        </a>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                        asChild
                      >
                        <a href={project.code} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4" />
                          Source Code
                        </a>
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
