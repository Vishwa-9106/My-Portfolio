import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Download } from "lucide-react";

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const fullText = "B.tech AI&DS student";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const codeSnippet = `const developer = {
  name: "Vishwa D",
  role: "${displayText}",
  institution: "KIT - kalaignar karunanidhi institute of technology",
  skills: [
    "React", "TypeScript", "Node.js",
    "Python", "SQL", "Java" ,"C++"
  ],
  passionate: true,
  innovative: true,
  hireable: () => {
    return this.passionate && 
           this.innovative &&
           this.skills.length > 0;
  }
};`;

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="space-y-2">
            <motion.p
              className="text-accent text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Hi, I'm
            </motion.p>
            <motion.h1
              className="text-5xl md:text-7xl font-bold"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="gradient-text">Vishwa</span>
            </motion.h1>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground/80">
              {displayText}
              <span className="animate-pulse">|</span>
            </h2>
          </div>

          <motion.p
            className="text-lg text-muted-foreground max-w-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Crafting innovative web solutions with modern technologies. 
            Passionate about creating seamless user experiences and scalable applications.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Button
              onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-primary hover:bg-primary-glow transition-all glow-effect"
            >
              View Projects
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
            >
              <a href="/Vishwa_Resume.pdf" download>
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </motion.div>

          <motion.div
            className="flex gap-4 pt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {[
              { icon: Github, href: "https://github.com/Vishwa-9106" },
              { icon: Linkedin, href: "https://linkedin.com/in/vishwa-d-026445319/" },
              { icon: Mail, href: "mailto:vishwadhanapal9126@gmail.com" },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <social.icon size={24} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Content - Code Window */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            className="bg-card border border-border rounded-lg overflow-hidden shadow-2xl"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {/* Window Controls */}
            <div className="bg-secondary px-4 py-3 flex items-center gap-2">
              <div className="flex gap-2">
                <motion.div
                  className="w-3 h-3 rounded-full bg-red-500"
                  whileHover={{ scale: 1.3 }}
                />
                <motion.div
                  className="w-3 h-3 rounded-full bg-yellow-500"
                  whileHover={{ scale: 1.3 }}
                />
                <motion.div
                  className="w-3 h-3 rounded-full bg-green-500"
                  whileHover={{ scale: 1.3 }}
                />
              </div>
              <span className="text-sm text-muted-foreground ml-4">developer.js</span>
            </div>

            {/* Code Content */}
            <div className="p-6 font-mono text-sm overflow-x-auto">
              <pre className="text-foreground/90">
                <code>{codeSnippet}</code>
              </pre>
            </div>
          </motion.div>

          {/* Floating Elements */}
          <motion.div
            className="absolute -top-10 -right-10 text-6xl"
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            💻
          </motion.div>
          <motion.div
            className="absolute -bottom-10 -left-10 text-5xl"
            animate={{
              y: [0, -15, 0],
              rotate: [0, -10, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          >
            🚀
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
