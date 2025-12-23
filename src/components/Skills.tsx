import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Server, Database, Sparkles } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Code2,
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap"],
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Python", "Node.js", "Express", "REST APIs"],
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Database",
    icon: Database,
    skills: ["SQLite"],
    color: "from-orange-500 to-amber-500",
  },
  {
    title: "Other",
    icon: Sparkles,
    skills: ["Java", "Machine Learning", "AI Basics", "Git"],
    color: "from-purple-500 to-pink-500",
  },
];

const SkillCard = ({ category, index }: { category: typeof skillCategories[0]; index: number }) => {
  const Icon = category.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="relative group"
    >
      <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500 h-full relative overflow-hidden">
        {/* Animated gradient background */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
        />
        
        {/* Floating icon background */}
        <motion.div
          className="absolute -top-10 -right-10 opacity-5 group-hover:opacity-10 transition-opacity duration-500"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <Icon size={120} />
        </motion.div>

        <div className="relative">
          <motion.div
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${category.color} text-white mb-4 shadow-lg`}
          >
            <Icon size={24} />
          </motion.div>
          
          <h3 className="text-lg font-display font-bold text-foreground mb-4">
            {category.title}
          </h3>
          
          <div className="flex flex-wrap gap-2">
            {category.skills.map((skill, skillIndex) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.1 + skillIndex * 0.05 + 0.3,
                }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-3 py-2 rounded-lg bg-background/50 border border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 bg-background relative overflow-hidden" ref={ref}>
      {/* Animated background lines */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent w-full"
            style={{ top: `${20 + i * 20}%` }}
            animate={{ x: ["-100%", "100%"] }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-2"
          >
            My Expertise
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-2">
            Skills &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Technologies
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCard key={category.title} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
