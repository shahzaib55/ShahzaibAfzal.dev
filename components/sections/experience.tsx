"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Calendar, Building, ExternalLink } from "lucide-react"

const experiences = [
  {
    company: "Emakina",
    position: "Senior Full-Stack Software Developer",
    duration: "Jun 2023 - Present (2 yrs 8 mos)",
    location: "Onsite",
    type: "Full-time",
    description:
      "Leading engineering efforts for distributed systems, mastering microservices orchestration, and delivering high-performance data-driven applications.",
    responsibilities: [
      "Engineered orchestration-based Saga pattern to manage distributed transactions across multiple microservices, ensuring data consistency and fault tolerance.",
      "Designed and optimized PostgreSQL schemas, applying advanced indexing, query tuning, and partitioning to improve data throughput and reduce query latency across millions of records.",
      "Collaborated with product owners and clients, acting as a technical lead on backend-heavy projects.",
      "Implemented Outbox pattern for atomic writes and event publication, and Inbox for idempotent processing.",
      "Translated Figma wireframes into pixel-perfect, accessible components aligned with WCAG standards.",
      "Built interactive dashboards and emissions reports using Chart.js and D3.js, translating complex data insights into clear and user friendly visualizations.",
    ],
    technologies: ["Node.js", "React", "PostgreSQL", "Microservices", "Saga Pattern", "Chart.js", "Docker", "AWS"],
    achievements: [
      "Optimized database performance for millions of records",
      "Successfully implemented fault-tolerant distributed transactions",
      "Delivered pixel-perfect accessible UI components",
    ],
  },
  {
    company: "Abbeal",
    position: "Mid-Level Full-Stack Software Developer",
    duration: "Jan 2021 - Apr 2023 (2 yrs 3 mos)",
    location: "Remote",
    type: "Full-time",
    description:
      "Specialized in large-scale data processing systems, real-time communications, and front-end performance optimization.",
    responsibilities: [
      "Enable MongoDB sharding and replication for a large-scale data processing system.",
      "Used Webpack and Vite for module bundling, asset optimization, and build performance improvements, reducing load times and improving Core Web Vitals scores.",
      "Implemented subscriptions in GraphQL to enable real-time data streaming and improve the user experience.",
      "Streamlined the build, test, and deployment process by implementing Docker within GitLab CI/CD workflows.",
      "Developed responsive web interfaces that incorporated security best practices and performed optimized API integrations.",
      "Improved performance using React hooks, memoization, and deferred rendering.",
    ],
    technologies: ["React", "MongoDB", "GraphQL", "Docker", "Vite", "GitLab CI/CD", "Node.js", "Core Web Vitals"],
    achievements: [
      "Reduced load times and improved Core Web Vitals scores",
      "Implemented real-time data streaming via GraphQL Subscriptions",
      "Optimized high-scale data processing with MongoDB sharding",
    ],
  },
  {
    company: "Cyrex Enterprise",
    position: "BackEnd Software Developer",
    duration: "Nov 2018 - Nov 2020 (2 yrs)",
    location: "Remote",
    type: "Full-time",
    description:
      "Focused on building and scaling high-traffic SaaS platforms and implementing advanced security mechanisms.",
    responsibilities: [
      "Developed advanced authentication and authorization mechanisms using Nest.js, including JWT and ABAC.",
      "Built and scaled a SaaS platform serving over 100M monthly users, ensuring performance, security, and scalability.",
      "Managed API traffic with rate-limiting and routing using API Gateway pattern.",
      "Leveraged Docker Compose to orchestrate multi-container environments for efficient local development and testing.",
      "Implemented advance data pipelines using MongoDB’s aggregation framework to perform data analysis and generate insights.",
    ],
    technologies: ["Nest.js", "Node.js", "MongoDB", "Docker", "JWT", "API Gateway", "ABAC", "SaaS Scaling"],
    achievements: [
      "Scaled platform to handle 100M+ monthly users",
      "Implemented complex ABAC security models",
      "Automated development environments with Docker Compose",
    ],
  },
  {
    company: "Xenure.co",
    position: "Software Developer Intern",
    duration: "Oct 2017 - Oct 2018 (1 yr)",
    location: "Remote",
    type: "Internship",
    description:
      "Gained hands-on experience in full-stack development, testing, and third-party service integration.",
    responsibilities: [
      "Integrated third-party services (analytics, payments) using secure and scalable API architecture.",
      "Utilized Jest’s test runners, assertions, and mocking capabilities for comprehensive unit testing.",
      "Managed state across React application using Context API for better performance and maintainability.",
      "Supported internal dashboards with contributions using Vue.js components.",
    ],
    technologies: ["React", "Jest", "Context API", "Vue.js", "API Integration", "JavaScript"],
    achievements: [
      "Successfully integrated secure payment gateways",
      "Improved code reliability with automated testing",
      "Developed features across multiple front-end frameworks",
    ],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-20 bg-gradient-to-b from-[#0a0a0a] via-[#1a0a2e]/20 to-[#0a0a0a]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-600/20 to-violet-600/20 border border-purple-500/30 rounded-full text-purple-300 text-sm font-medium mb-6">
            Professional Journey
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Work{" "}
            <span className="bg-gradient-to-r from-purple-400 to-violet-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-600 mx-auto rounded-full mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            My professional journey and key contributions in software development
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 lg:left-1/2 transform lg:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-purple-500 via-violet-600 to-purple-500 rounded-full" />

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative flex items-center ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 lg:left-1/2 transform lg:-translate-x-1/2 w-6 h-6 bg-gradient-to-r from-purple-500 to-violet-600 rounded-full border-4 border-[#0a0a0a] z-10 shadow-lg">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-violet-600 rounded-full blur-md opacity-50" />
                </div>

                {/* Content */}
                <div className={`ml-20 lg:ml-0 lg:w-1/2 ${index % 2 === 0 ? "lg:pr-16" : "lg:pl-16"}`}>
                  <motion.div
                    className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/80 p-8 rounded-2xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 group overflow-hidden"
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    {/* Background gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-violet-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Header */}
                    <div className="relative mb-6">
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span
                          className={`px-3 py-1 ${exp.type === "Full-time" ? "bg-green-600" : "bg-blue-600"} text-white text-sm rounded-full font-medium`}
                        >
                          {exp.type}
                        </span>
                        <span className="px-3 py-1 bg-gray-700 text-gray-300 text-sm rounded-full">{exp.location}</span>
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors duration-300">
                        {exp.position}
                      </h3>

                      <div className="flex items-center text-purple-400 mb-2">
                        <Building size={18} className="mr-2" />
                        <span className="font-semibold text-lg">{exp.company}</span>
                      </div>

                      <div className="flex items-center text-gray-400 mb-4">
                        <Calendar size={16} className="mr-2" />
                        <span>{exp.duration}</span>
                      </div>

                      <p className="text-gray-300 mb-6 leading-relaxed">{exp.description}</p>
                    </div>

                    {/* Responsibilities */}
                    <div className="relative mb-6">
                      <h4 className="text-white font-semibold mb-4 flex items-center">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mr-3" />
                        Key Responsibilities
                      </h4>
                      <ul className="space-y-3">
                        {exp.responsibilities.map((responsibility, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                            transition={{ duration: 0.5, delay: index * 0.2 + idx * 0.1 }}
                            className="text-gray-300 text-sm flex items-start group/item"
                          >
                            <span className="text-purple-400 mr-3 mt-1.5 group-hover/item:text-violet-400 transition-colors duration-200">
                              •
                            </span>
                            <span className="group-hover/item:text-white transition-colors duration-200">
                              {responsibility}
                            </span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="relative mb-6">
                      <h4 className="text-white font-semibold mb-4 flex items-center">
                        <div className="w-2 h-2 bg-violet-500 rounded-full mr-3" />
                        Technologies Used
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, idx) => (
                          <motion.span
                            key={idx}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.3, delay: index * 0.2 + idx * 0.05 }}
                            className="px-3 py-1 bg-gradient-to-r from-gray-700/50 to-gray-800/50 text-gray-300 text-xs rounded-full border border-gray-600/30 hover:border-purple-500/50 hover:bg-gradient-to-r hover:from-purple-600/20 hover:to-violet-600/20 hover:text-white transition-all duration-300"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Achievements */}
                    <div className="relative">
                      <h4 className="text-white font-semibold mb-4 flex items-center">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3" />
                        Key Achievements
                      </h4>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                            transition={{ duration: 0.5, delay: index * 0.2 + idx * 0.1 + 0.3 }}
                            className="text-gray-300 text-sm flex items-start group/achievement"
                          >
                            <span className="text-emerald-400 mr-3 mt-1.5 group-hover/achievement:text-emerald-300 transition-colors duration-200">
                              ✓
                            </span>
                            <span className="group-hover/achievement:text-white transition-colors duration-200">
                              {achievement}
                            </span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* Hover effect overlay */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ExternalLink className="text-purple-400" size={20} />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-purple-600/10 to-violet-600/10 p-8 rounded-2xl border border-purple-500/20">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Work Together?</h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              I'm always excited to take on new challenges and collaborate on innovative projects. Let's discuss how we
              can bring your ideas to life.
            </p>
            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-violet-700 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
