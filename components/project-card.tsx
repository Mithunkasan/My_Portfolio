import Image from "next/image"

interface ProjectCardProps {
  title: string
  category: string
  description: string
  technologies: string[]
  image: string
  featured?: boolean
}

export function ProjectCard({ title, category, description, technologies, image, featured = false }: ProjectCardProps) {
  return (
    <div
      className={`glass rounded-2xl overflow-hidden group hover:border-primary/50 transition-all duration-300 h-full flex flex-col ${
        featured
          ? "lg:col-span-2 xl:col-span-1 border-primary/30 bg-gradient-to-br from-primary/10 to-secondary/10"
          : ""
      }`}
    >
      {/* Image */}
      <div className="relative h-48 md:h-64 overflow-hidden">
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
      </div>

      {/* Content */}
      <div className="p-6 flex-grow flex flex-col">
        <p className="text-primary text-sm font-semibold mb-2">{category}</p>
        <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{title}</h3>
        <p className="text-muted-foreground mb-4 flex-grow">{description}</p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mt-4">
          {technologies.map((tech) => (
            <span key={tech} className="px-3 py-1 bg-primary/20 text-primary text-xs rounded-full">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
