"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Code, Database, Cloud, Wrench, Zap, Users, Sparkles, ChevronDown, ChevronUp } from "lucide-react"
import { useState } from "react"

const skillCategories = [
  {
    title: "Languages & Frameworks",
    icon: Code,
    skills: [
      "Node.js",
      "TypeScript",
      "Python (FastAPI, Django)",
      "JavaScript (OOP)",
      "Nest.js",
      "Fastify.js",
      "Express.js",
      "Laravel",
      "RESTful APIs",
    ],
  },
  {
    title: "Frontend Development",
    icon: Zap,
    skills: ["React.js", "Next.js", "Redux", "HTML / CSS", "Tailwind CSS", "Chart.js", "D3.js", "Bootstrap", "Vue.js"],
  },
  {
    title: "Data Management",
    icon: Database,
    skills: [
      "PostgreSQL (Advanced Indexing/Partitioning)",
      "MongoDB (Sharding/Replication)",
      "Redis",
      "GraphQL",
      "MySQL",
      "Prisma",
    ],
  },
  {
    title: "Infrastructure & DevOps",
    icon: Cloud,
    skills: ["AWS", "Docker", "Kubernetes", "Vercel", "RabbitMQ", "Kafka", "Nginx", "Netlify", "Render"],
  },
  {
    title: "AI Infrastructure",
    icon: Sparkles,
    skills: [
      "OpenAI API",
      "Anthropic Claude",
      "LangChain",
      "Vector Databases (Pinecone/Milvus)",
      "Prompt Engineering",
      "Content Moderation",
      "Semantic Search",
    ],
  },
  {
    title: "Testing & Productivity",
    icon: Users,
    skills: ["TDD (Jest, Cypress)", "ELK Stack", "Git", "Jira", "Slack", "ClickUp", "Trello", "CI/CD Workflows"],
  },
  {
    title: "Architecture & Patterns",
    icon: Wrench,
    skills: [
      "Saga Pattern",
      "CQRS",
      "Outbox/Inbox Patterns",
      "Microservices",
      "WebSockets",
      "Swagger",
      "Payment Integration",
    ],
  },
]

const additionalExpertise = [
  {
    icon: Code,
    title: "Version Control",
    description: "Git, GitHub workflows",
  },
  {
    icon: Wrench,
    title: "Testing",
    description: "Jest, Unit Testing",
  },
  {
    icon: Zap,
    title: "Responsive Design",
    description: "Mobile-first approach",
  },
]

export default function Skills() {
  const [showAll, setShowAll] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="py-20 bg-[#0a0a0a]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-600/20 to-violet-600/20 border border-purple-500/30 rounded-full text-purple-300 text-sm font-medium mb-6">
            Technical Expertise
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Technical{" "}
            <span className="bg-gradient-to-r from-purple-400 to-violet-400 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-violet-600 mx-auto rounded-full mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Comprehensive expertise across the full technology stack, delivering high-performance and scalable digital solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {skillCategories.slice(0, 6).map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              className="group"
            >
              <div className="relative bg-gradient-to-br from-gray-800/40 to-gray-900/60 p-8 rounded-3xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 h-full shadow-lg hover:shadow-purple-500/10 hover:-translate-y-2 overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-purple-600/10 transition-colors duration-500" />
                <div className="flex items-center mb-8 relative">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-violet-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg shadow-purple-900/20 group-hover:scale-110 transition-transform duration-300">
                    <category.icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors duration-300">
                    {category.title}
                  </h3>
                </div>
                <div className="grid gap-4 relative">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ duration: 0.5, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                      className="flex items-center text-gray-400 hover:text-white transition-colors duration-200 group/item"
                    >
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-3 group-hover/item:scale-150 group-hover/item:bg-violet-400 transition-all duration-200" />
                      <span className="text-sm font-medium">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Hidden Section: Architecture & Patterns */}
        <div className="flex flex-col items-center">
          {showAll && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="w-full grid lg:grid-cols-3 gap-8 mb-12"
            >
              <div className="lg:col-start-2">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative bg-gradient-to-br from-gray-800/40 to-gray-900/60 p-8 rounded-3xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 h-full shadow-lg hover:shadow-purple-500/10 hover:-translate-y-2 overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-purple-600/10 transition-colors duration-500" />
                  <div className="flex items-center mb-8 relative">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-violet-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg shadow-purple-900/20 group-hover:scale-110 transition-transform duration-300">
                      <Wrench className="text-white" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors duration-300">
                      Architecture & Patterns
                    </h3>
                  </div>
                  <div className="grid gap-4 relative">
                    {skillCategories[6].skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: skillIndex * 0.05 }}
                        className="flex items-center text-gray-400 hover:text-white transition-colors duration-200 group/item"
                      >
                        <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-3 group-hover/item:scale-150 group-hover/item:bg-violet-400 transition-all duration-200" />
                        <span className="text-sm font-medium">{skill}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          <motion.button
            onClick={() => setShowAll(!showAll)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600/20 to-violet-600/20 border border-purple-500/30 rounded-full text-purple-300 hover:text-white hover:bg-purple-600/40 transition-all duration-300 font-medium mb-12"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {showAll ? (
              <>
                Show Less <ChevronUp size={20} />
              </>
            ) : (
              <>
                View More Specializations <ChevronDown size={20} />
              </>
            )}
          </motion.button>
        </div>

        {/* Additional Expertise */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center pt-8 border-t border-gray-800/50"
        >
          <h3 className="text-2xl lg:text-3xl font-bold text-white mb-12">Tools & Methodologies</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {additionalExpertise.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                className="bg-gradient-to-br from-gray-800/40 to-gray-900/60 p-8 rounded-3xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/5 group"
              >
                <div className="w-14 h-14 bg-gray-800/80 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-purple-600/20 transition-all duration-300">
                  <item.icon className="text-purple-400 group-hover:text-white transition-colors duration-300" size={28} />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{item.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

