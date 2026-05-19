"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/skills";

const timeline = [
  {
    year: "2024",
    title: "Senior Full-Stack Developer",
    company: "Tech Company",
    description: "Leading development of key product features and mentoring junior developers.",
  },
  {
    year: "2022",
    title: "Full-Stack Developer",
    company: "Startup Inc",
    description: "Built and maintained multiple client projects using React, Node.js, and PostgreSQL.",
  },
  {
    year: "2020",
    title: "Frontend Developer",
    company: "Digital Agency",
    description: "Created responsive websites and web applications for various clients.",
  },
  {
    year: "2018",
    title: "Started Learning",
    company: "Self-taught",
    description: "Began my journey into web development with HTML, CSS, and JavaScript.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 px-6">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <p className="text-accent text-sm tracking-[0.2em] mb-2 uppercase">About Me</p>
            <h1 className="font-display text-5xl md:text-6xl mb-6">
              A Developer Who
              <br />
              Loves Creating
            </h1>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="aspect-square rounded-2xl overflow-hidden bg-surface">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              <h2 className="font-display text-3xl">Hello, I&apos;m a developer based in the cloud.</h2>
              <p className="text-text-secondary text-lg leading-relaxed">
                With over 6 years of experience in web development, I specialize in
                building performant, accessible, and beautiful web applications.
                My journey started with curiosity about how things work on the
                internet, and it has evolved into a career where I get to solve
                complex problems while creating meaningful experiences.
              </p>
              <p className="text-text-secondary text-lg leading-relaxed">
                When I&apos;m not coding, you can find me exploring new technologies,
                contributing to open source, or sharing knowledge through writing.
                I believe in continuous learning and staying up-to-date with the
                latest trends in web development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6 bg-surface">
        <div className="max-w-[800px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-accent text-sm tracking-[0.2em] mb-2 uppercase">Journey</p>
            <h2 className="font-display text-4xl">Experience Timeline</h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" />

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-accent rounded-full flex items-center justify-center transform -translate-x-1/2">
                  <span className="text-white text-xs font-bold">{item.year.slice(-2)}</span>
                </div>
                <div
                  className={`ml-12 md:ml-0 md:w-1/2 ${
                    index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                  }`}
                >
                  <span className="text-accent text-sm font-medium">{item.year}</span>
                  <h3 className="font-display text-xl mt-1">{item.title}</h3>
                  <p className="text-text-secondary text-sm mb-2">{item.company}</p>
                  <p className="text-text-secondary">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-20 px-6">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-accent text-sm tracking-[0.2em] mb-2 uppercase">Expertise</p>
            <h2 className="font-display text-4xl">Technical Skills</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 border border-border rounded-xl"
              >
                <h3 className="font-display text-xl mb-6">{category.name}</h3>
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm mb-2">
                        <span>{skill.name}</span>
                        <span className="text-text-secondary">{skill.level}%</span>
                      </div>
                      <div className="h-1 bg-background rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}