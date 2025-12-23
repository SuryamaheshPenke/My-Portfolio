import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Layers } from "lucide-react";

const projects = [
  {
    title: "User Management Dashboard",
    description:
      "Built a responsive web application to manage user data with features like listing, search, sorting, filtering, and pagination. Implemented add, edit, and delete user functionality using JSON-Placeholder mock API.",
    tech: ["React.js", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
    link: "https://suryamahesh.netlify.app",
    featured: true,
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    title: "Food Munch",
    description:
      "Developed a responsive website for Food Store where users can see a list of food items, detailed information about a food item, and offers. Implemented product YouTube videos using Bootstrap embed and modal components.",
    tech: ["HTML", "CSS", "Bootstrap"],
    featured: false,
    gradient: "from-orange-500 to-red-500",
  },
  {
    title: "Todos Application",
    description:
      "A task management solution with streamlined CRUD operations through JavaScript event listeners and dynamic UI updates. Secure task persistence with local storage methods.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    featured: false,
    gradient: "from-green-500 to-emerald-500",
  },
  {
    title: "Malware Detection Framework",
    description:
      "A framework for reverse-engineered Android applications using Machine Learning. Functions by identifying current patterns of malware activity to distinguish between identified and unidentified threats.",
    tech: ["React.js", "Node.js", "Python", "AI", "ML"],
    featured: true,
    gradient: "from-purple-500 to-pink-500",
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 20;
    const y = (e.clientY - rect.top - rect.height / 2) / 20;
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${-mousePosition.y}deg) rotateY(${mousePosition.x}deg)`,
        transition: "transform 0.1s ease-out",
      }}
      className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-500"
    >
      {/* Gradient overlay on hover */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
      />
      
      {/* Shine effect */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: isHovered
            ? `radial-gradient(circle at ${50 + mousePosition.x * 5}% ${50 + mousePosition.y * 5}%, hsl(var(--primary) / 0.15), transparent 50%)`
            : "none",
        }}
      />
      
      {/* Top gradient bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${project.gradient}`} />

      <div className="relative p-6 md:p-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              {project.featured && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-primary/10 text-primary"
                >
                  <Layers size={12} />
                  Featured
                </motion.span>
              )}
            </div>
            <h3 className="text-xl font-display font-bold text-foreground group-hover:text-primary transition-colors duration-300">
              {project.title}
            </h3>
          </div>
          <div className="flex gap-2">
            {project.link && (
              <motion.a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-lg bg-card border border-border hover:border-primary/50 text-muted-foreground hover:text-primary transition-all duration-300"
              >
                <ExternalLink size={18} />
              </motion.a>
            )}
          </div>
        </div>

        <p className="text-muted-foreground mb-6 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech, techIndex) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: techIndex * 0.05 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${project.gradient} text-white shadow-lg`}
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Corner decoration */}
      <motion.div
        className={`absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br ${project.gradient} rounded-full opacity-10 blur-2xl group-hover:opacity-20 transition-opacity duration-500`}
      />
    </motion.div>
  );
};

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 bg-card/30 relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-2"
          >
            My Work
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-2">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Projects
            </span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Explore my latest work showcasing full-stack development skills
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
