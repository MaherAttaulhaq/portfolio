"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="min-h-[90vh] flex items-center justify-center px-6">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-[1200px] mx-auto text-center"
        >
          <motion.p variants={item} className="text-accent text-sm tracking-[0.2em] mb-6 uppercase">
            Hello, I&apos;m
          </motion.p>
          <motion.h1
            variants={item}
            className="font-display text-5xl md:text-7xl lg:text-8xl mb-6"
          >
            A Full-Stack
            <br />
            Developer
          </motion.h1>
          <motion.p
            variants={item}
            className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-10"
          >
            I craft elegant solutions to complex problems, building products
            that are both beautiful and functional.
          </motion.p>
          <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white font-medium rounded-lg hover:bg-accent-hover transition-colors"
            >
              View My Work
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 border border-border text-text-primary font-medium rounded-lg hover:border-accent transition-colors"
            >
              Get In Touch
            </Link>
          </motion.div>

          <motion.div
            variants={item}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-text-secondary"
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 px-6">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <p className="text-accent text-sm tracking-[0.2em] mb-2 uppercase">Selected Work</p>
              <h2 className="font-display text-4xl">Featured Projects</h2>
            </div>
            <Link
              href="/projects"
              className="text-text-secondary hover:text-accent transition-colors hidden md:block"
            >
              View All →
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-xl mb-4 aspect-[16/10]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-display text-xl mb-2">{project.title}</h3>
                <p className="text-text-secondary text-sm mb-3 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 bg-background rounded text-text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>

          <Link
            href="/projects"
            className="text-text-secondary hover:text-accent transition-colors md:hidden mt-8 inline-block"
          >
            View All Projects →
          </Link>
        </div>
      </section>

      {/* Skills Highlight */}
      <section className="py-24 px-6 bg-surface">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-accent text-sm tracking-[0.2em] mb-2 uppercase">Expertise</p>
            <h2 className="font-display text-4xl">Skills & Technologies</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((category, catIndex) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1 }}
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
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full bg-accent rounded-full"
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

      {/* CTA Section */}
      <section className="py-24 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-[800px] mx-auto text-center"
        >
          <h2 className="font-display text-4xl md:text-5xl mb-6">
            Let&apos;s Work Together
          </h2>
          <p className="text-text-secondary text-lg mb-8">
            Have a project in mind? I&apos;d love to hear about it. Let&apos;s
            create something amazing together.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white font-medium rounded-lg hover:bg-accent-hover transition-colors"
          >
            Start a Conversation
          </Link>
        </motion.div>
      </section>
    </div>
  );
}