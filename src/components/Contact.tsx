import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone, Github, Linkedin, Twitter } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "vishwadhanapal9126@gmail.com",
      link: "mailto:vishwadhanapal9126@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 6383329471",
      link: "tel:+916383329471",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "India",
      link: null,
    },
  ];

  const socialLinks = [
    { icon: Github, label: "GitHub", link: "https://github.com/Vishwa-9106" },
    { icon: Linkedin, label: "LinkedIn", link: "https://www.linkedin.com/in/vishwa-d-026445319/" },
    { icon: Twitter, label: "Twitter", link: "https://twitter.com" },
  ];

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="container mx-auto max-w-4xl">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Have a project in mind or just want to chat? Feel free to reach out!
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {contactInfo.map((info, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -10, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card
                  className="p-6 bg-card border-border hover:border-primary transition-all duration-300 text-center group cursor-pointer"
                  onClick={() => info.link && window.open(info.link, "_blank")}
                >
                  <div className="flex flex-col items-center space-y-3">
                    <motion.div
                      className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <info.icon className="text-primary" size={24} />
                    </motion.div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{info.label}</p>
                      <p className="font-semibold">{info.value}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <Card className="p-8 bg-card border-border">
            <div className="text-center space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-4">Let's Work Together</h3>
                <p className="text-muted-foreground">
                  I'm always interested in hearing about new projects and opportunities.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    className="bg-primary hover:bg-primary-glow transition-all glow-effect w-full sm:w-auto"
                    onClick={() => window.open("mailto:vishwadhanapal9126@gmail.com")}
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    Send Email
                  </Button>
                </motion.div>
              </div>

              {/* Social Links */}
              <div className="pt-8 border-t border-border">
                <p className="text-sm text-muted-foreground mb-4">Connect with me</p>
                <div className="flex justify-center gap-6">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center transition-all duration-300"
                      whileHover={{
                        scale: 1.2,
                        rotate: 360,
                        backgroundColor: "hsl(var(--primary))",
                        color: "hsl(var(--primary-foreground))",
                        boxShadow: "0 0 20px hsl(var(--primary) / 0.5)",
                      }}
                      whileTap={{ scale: 0.9 }}
                      aria-label={social.label}
                    >
                      <social.icon size={20} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </ScrollReveal>

        {/* Footer */}
        <ScrollReveal>
          <div className="text-center mt-12 text-sm text-muted-foreground">
            <p>© 2024 Vishwa . Built with React & TailwindCSS</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Contact;
