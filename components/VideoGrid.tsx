import { Play } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface VideoProject {
  id: string
  title: string
  category: string
  thumbnail: string
  year: number
  featured?: boolean
}

interface VideoGridProps {
  projects: VideoProject[]
}

export default function VideoGrid({ projects }: VideoGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <Link
          href={`#${project.id}`}
          key={project.id}
          className={cn(
            "group relative overflow-hidden rounded-lg aspect-video bg-black/50",
            project.featured && "md:col-span-2",
          )}
        >
          <Image
            src={project.thumbnail || "/placeholder.svg"}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />

          <div className="absolute inset-0 flex flex-col justify-end p-6">
            <div className="transform transition-transform duration-300 group-hover:translate-y-0 translate-y-2">
              <div className="text-xs font-medium text-green-400 mb-2 uppercase tracking-wider">
                {project.category} • {project.year}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>

              <div className="flex items-center mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-400 text-black">
                  <Play size={18} className="ml-1" />
                </div>
                <span className="ml-3 text-sm text-white/80">Watch Project</span>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
