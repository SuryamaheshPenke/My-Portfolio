import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, Trophy } from "lucide-react";

const education = [
  {
    degree: "Industry Ready Certification in Full-stack Development",
    institution: "Nxtwave Disruptive Technologies",
    period: "Aug 2022 – Ongoing",
    icon: Award,
  },
  {
    degree: "B.Tech Computer Science Engineering",
    institution: "VSM College of Engineering, Ramachandrapuram",
    period: "2019 – 2023",
    grade: "6.22 CGPA",
    icon: GraduationCap,
  },
  {
    degree: "Intermediate MPC",
    institution: "Vijaya Gayathri Jr College, Kakinada",
    period: "2017 - 2019",
    grade: "8.04 CGPA",
    icon: GraduationCap,
  },
];

const achievements = [
  {
    title: "Football - State Level",
    description: "State-level certificate with 200 participants",
    icon: Trophy,
  },
  {
    title: "Debugging Competition",
    description: "Won prize among 50 participants",
    icon: Award,
  },
  {
    title: "NPTEL (SWAYAM) Certificate",
    description: "Programming course focusing on logical thinking and programmatic solutions",
    icon: Award,
  },
];

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-24 bg-card/30" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm tracking-wider uppercase">
            Academic Background
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-2">
            Education & Achievements
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <h3 className="text-2xl font-display font-bold text-foreground mb-6 flex items-center gap-2">
              <GraduationCap className="text-primary" />
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-5 rounded-xl bg-background border border-border hover:border-primary/30 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <edu.icon size={20} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                        {edu.degree}
                      </h4>
                      <p className="text-muted-foreground text-sm">{edu.institution}</p>
                      <div className="flex items-center gap-3 mt-2 text-sm">
                        <span className="text-primary">{edu.period}</span>
                        {edu.grade && (
                          <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-xs">
                            {edu.grade}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-2xl font-display font-bold text-foreground mb-6 flex items-center gap-2">
              <Trophy className="text-primary" />
              Achievements
            </h3>
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-5 rounded-xl bg-background border border-border hover:border-primary/30 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-accent/50 text-accent-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <achievement.icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                        {achievement.title}
                      </h4>
                      <p className="text-muted-foreground text-sm">{achievement.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
