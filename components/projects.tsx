"use client"

import { useState } from "react"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { ProjectCard } from "@/components/project-card"
import ScrollReveal from "@/components/scroll-reveal"

const projects = [
  {
    title: "Nanjil Varankal Matrimony",
    category: "Web Development",
    description:
      "A complete e-commerce solution with product management, payment integration, and user authentication.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL"],
    image: "/Nanjils.jpeg",
  },
  {
    title: "SaaS Dashboard",
    category: "Web Development",
    description: "Analytics dashboard with real-time data visualization and interactive charts for business insights.",
    technologies: ["React", "TypeScript", "Recharts", "Tailwind CSS"],
    image: "/saas-dashboard.jpg",
    featured: true,
  },
  {
    title: "Task Management App",
    category: "Full Stack Development",
    description: "Collaborative task management tool with real-time updates and team collaboration features.",
    technologies: ["Next.js", "Prisma", "PostgreSQL", "WebSocket"],
    image: "/task-management-app.jpg",
  },
  {
    title: "Content Management System",
    category: "Web Development",
    description: "Headless CMS with powerful content management capabilities and flexible deployment options.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "REST API"],
    image: "/cms-content-management.jpg",
  },
]

export default function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => setCurrentIndex((prev) => (prev + 1) % projects.length)
  const prev = () => setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length)

  return (
    <section id="projects" className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="slide-up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">My Projects</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover the projects that showcase my passion for design and innovation
            </p>
          </div>
        </ScrollReveal>

        {/* Desktop Grid */}
        <div className="hidden lg:grid grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          {projects.map((project, index) => (
            <ScrollReveal
              key={index}
              variant="slide-up"
              delay={index * 150}
              className="h-full"
            >
              <ProjectCard {...project} featured={project.featured || false} />
            </ScrollReveal>
          ))}
        </div>

        {/* Mobile Carousel */}
        <ScrollReveal variant="scale">
          <div className="lg:hidden">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl">
                <ProjectCard {...projects[currentIndex]} featured={true} />
              </div>

              {/* Carousel Controls */}
              <div className="flex justify-center items-center gap-4 mt-8">
                <button
                  onClick={prev}
                  className="p-3 rounded-full bg-primary/20 text-primary hover:bg-primary/30 transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <div className="flex gap-2">
                  {projects.map((_, index) => (
                    <div
                      key={index}
                      className={`h-2 rounded-full transition-all ${
                        index === currentIndex ? "bg-primary w-8" : "bg-muted w-2"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={next}
                  className="p-3 rounded-full bg-primary/20 text-primary hover:bg-primary/30 transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* See All Button */}
        <ScrollReveal variant="slide-up" delay={200}>
          <div className="flex justify-center mt-12">
            <a
              href="#projects"
              className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-semibold hover:opacity-90 hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl hover:shadow-primary/20"
            >
              See All Projects
              <ArrowRight size={20} />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
