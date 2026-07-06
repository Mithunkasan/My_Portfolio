"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowRight } from "lucide-react"
import { ProjectCard } from "@/components/project-card"
import ScrollReveal from "@/components/scroll-reveal"

const projects = [
  {
    title: "Nanjil Varankal Matrimony",
    category: "Web Application Development",
    description:
      "Admin registers users, who log in and browse profiles to find suitable matrimonial matches.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Lovable Ai"],
    image: "/nanjils.png",
    source: "https://www.nanjilvarankal.com/",
  },
  {
    title: "VR GALAXY NETWORKS",
    category: "Web Application Development",
    description: "Analytics dashboard with real-time data visualization and interactive charts for business insights.",
    technologies: ["React", "TypeScript", "Recharts", "Tailwind CSS"],
    image: "/vrgalaxy.png",
    featured: true,
    source: "https://www.vrgalaxynetworks.com/",
  },
  {
    title: "Shaanvi Constructions",
    category: "Full Stack Development",
    description: "Collaborative task management tool with real-time updates and team collaboration features.",
    technologies: ["Next.js", "Prisma", "PostgreSQL", "WebSocket"],
    image: "/shaanvi.png",
    source: "https://shaanvi-construction.vercel.app/",
  },
  {
    title: "Employee Management System",
    category: "Web Application Development",
    description: "Headless CMS with powerful content management capabilities and flexible deployment options.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "REST API"],
    image: "/matt.png",
    source: "https://matt-employee-site.vercel.app/login",
  },
]

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const animationFrameRef = useRef<number | null>(null)
  const [scrollDistance, setScrollDistance] = useState(0)
  const [translateX, setTranslateX] = useState(0)

  useEffect(() => {
    const updateMeasurements = () => {
      if (!trackRef.current || !viewportRef.current) return

      const distance = Math.max(trackRef.current.scrollWidth - viewportRef.current.clientWidth, 0)
      setScrollDistance(distance)
    }

    updateMeasurements()
    window.addEventListener("resize", updateMeasurements)

    return () => window.removeEventListener("resize", updateMeasurements)
  }, [])

  useEffect(() => {
    const updateScroll = () => {
      if (!sectionRef.current || scrollDistance === 0) {
        setTranslateX(0)
        return
      }

      const sectionTop = sectionRef.current.offsetTop
      const progress = Math.min(Math.max((window.scrollY - sectionTop) / (scrollDistance * 1.5), 0), 1)
      setTranslateX(progress * scrollDistance)
    }

    const requestScrollUpdate = () => {
      if (animationFrameRef.current !== null) return

      animationFrameRef.current = window.requestAnimationFrame(() => {
        animationFrameRef.current = null
        updateScroll()
      })
    }

    requestScrollUpdate()
    window.addEventListener("scroll", requestScrollUpdate, { passive: true })

    return () => {
      window.removeEventListener("scroll", requestScrollUpdate)

      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [scrollDistance])

  const renderProjectCard = (project: (typeof projects)[number], featured: boolean) => {
    const { source, ...cardProject } = project
    const card = <ProjectCard {...cardProject} featured={featured} />

    if (!source) {
      return card
    }

    return (
      <a
        href={source}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} project`}
        className="block h-full"
      >
        {card}
      </a>
    )
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-visible"
      style={{ height: scrollDistance ? `calc(100vh + ${scrollDistance * 1.5}px)` : undefined }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="sticky top-0 z-10 flex min-h-screen max-w-7xl flex-col justify-center mx-auto px-4 py-20 sm:px-6 lg:px-8 md:py-24 overflow-hidden">
        <ScrollReveal variant="slide-up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">My Projects</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover the projects that showcase my passion for design and innovation
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="scale">
          <div ref={viewportRef} className="overflow-hidden mb-8">
            <div
              ref={trackRef}
              className="flex gap-6 will-change-transform"
              style={{ transform: `translateX(-${translateX}px)` }}
            >
              {projects.map((project) => (
                <div
                  key={project.title}
                  className="h-full shrink-0 basis-[calc((100%_-_3rem)/3)]"
                >
                  {renderProjectCard(project, project.featured || false)}
                </div>
              ))}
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
