import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Phone, ChevronDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import TypingAnimation from "./TypingAnimation";
const roles = ["Full-Stack Developer", "React Developer", "Python Engineer", "Problem Solver"];
const Hero = () => {
  return <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/20 via-background to-background" />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
      backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
      backgroundSize: '50px 50px'
    }} />
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => <motion.div key={i} className="absolute rounded-full" style={{
        width: Math.random() * 6 + 2,
        height: Math.random() * 6 + 2,
        background: `hsl(var(--primary) / ${Math.random() * 0.5 + 0.2})`,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`
      }} animate={{
        y: [0, Math.random() * -100 - 50, 0],
        x: [0, Math.random() * 100 - 50, 0],
        scale: [1, Math.random() + 0.5, 1]
      }} transition={{
        duration: Math.random() * 10 + 15,
        repeat: Infinity,
        ease: "easeInOut"
      }} />)}
      </div>

      {/* Glowing orbs */}
      <motion.div className="absolute top-1/4 -left-32 w-64 h-64 bg-primary/30 rounded-full blur-[100px]" animate={{
      scale: [1, 1.2, 1],
      opacity: [0.3, 0.5, 0.3]
    }} transition={{
      duration: 8,
      repeat: Infinity
    }} />
      <motion.div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-accent/30 rounded-full blur-[100px]" animate={{
      scale: [1.2, 1, 1.2],
      opacity: [0.3, 0.5, 0.3]
    }} transition={{
      duration: 8,
      repeat: Infinity
    }} />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div initial={{
        opacity: 0,
        y: 50
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        ease: "easeOut"
      }} className="text-center">
          <motion.div initial={{
          scale: 0,
          rotate: -180
        }} animate={{
          scale: 1,
          rotate: 0
        }} transition={{
          delay: 0.2,
          type: "spring",
          stiffness: 100
        }} className="mb-6">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium backdrop-blur-sm">
              <TypingAnimation texts={roles} />
            </span>
          </motion.div>

          <motion.h1 initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.3,
          duration: 0.8
        }} className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-foreground mb-6">
            <motion.span initial={{
            opacity: 0,
            x: -50
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            delay: 0.4,
            duration: 0.6
          }} className="text-7xl">
              Surya Mahesh
            </motion.span>{" "}
            <motion.span initial={{
            opacity: 0,
            x: 50
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            delay: 0.5,
            duration: 0.6
          }} className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary to-accent text-7xl">
              Penkey
            </motion.span>
          </motion.h1>

          <motion.p initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.6,
          duration: 0.8
        }} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            An enthusiastic and detail-oriented full-stack developer with expertise 
            in creating impactful digital solutions.
          </motion.p>

          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.7,
          duration: 0.8
        }} className="flex flex-wrap items-center justify-center gap-3 mb-10">
            {[{
            icon: Mail,
            text: "suryamaheshpenkey@gmail.com",
            href: "mailto:suryamaheshpenkey@gmail.com"
          }, {
            icon: Phone,
            text: "7673949165",
            href: "tel:7673949165"
          }, {
            icon: MapPin,
            text: "Hyderabad, Telangana"
          }].map((item, index) => <motion.div key={item.text} initial={{
            opacity: 0,
            scale: 0.8
          }} animate={{
            opacity: 1,
            scale: 1
          }} transition={{
            delay: 0.8 + index * 0.1
          }} whileHover={{
            scale: 1.05,
            y: -2
          }}>
                {item.href ? <a href={item.href} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card/50 border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 text-muted-foreground hover:text-foreground backdrop-blur-sm">
                    <item.icon size={18} className="text-primary" />
                    <span className="text-sm">{item.text}</span>
                  </a> : <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card/50 border border-border text-muted-foreground backdrop-blur-sm">
                    <item.icon size={18} className="text-primary" />
                    <span className="text-sm">{item.text}</span>
                  </div>}
              </motion.div>)}
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          scale: 0.8
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          delay: 1.1,
          duration: 0.5
        }} className="flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg" className="group relative overflow-hidden">
              <a href="/Surya_Mahesh_Resume.pdf" download>
                <motion.span className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center gap-2">
                  <Download size={18} className="group-hover:animate-bounce" />
                  Download Resume
                </span>
              </a>
            </Button>
            
            <div className="flex items-center gap-3">
              {[{
              icon: Linkedin,
              href: "https://www.linkedin.com/in/surya-mahesh-penke/",
              label: "LinkedIn"
            }, {
              icon: Github,
              href: "https://github.com",
              label: "GitHub"
            }].map(social => <motion.a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" whileHover={{
              scale: 1.1,
              rotate: 5
            }} whileTap={{
              scale: 0.95
            }} className="p-3 rounded-full bg-primary/10 border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 backdrop-blur-sm">
                  <social.icon size={24} />
                </motion.a>)}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} transition={{
      delay: 1.5
    }} className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.a href="#about" animate={{
        y: [0, 10, 0]
      }} transition={{
        duration: 1.5,
        repeat: Infinity
      }} className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown size={24} />
        </motion.a>
      </motion.div>
    </section>;
};
export default Hero;