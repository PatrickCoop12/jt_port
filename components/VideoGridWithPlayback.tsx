"use client"

import { useState } from "react"
import { Play, X } from "lucide-react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog"

interface VideoProject {
  id: string
  title: string
  category: string
  thumbnail: string
  year: number
  featured?: boolean
  videoUrl: string
  videoType: "youtube" | "vimeo" | "mp4"
  description?: string
}

interface VideoGridWithPlaybackProps {
  projects: VideoProject[]
}

export default function VideoGridWithPlayback({ projects }: VideoGridWithPlaybackProps) {
  const [selectedVideo, setSelectedVideo] = useState<VideoProject | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  const handleVideoClick = (project: VideoProject) => {
    setSelectedVideo(project)
    setIsOpen(true)
  }

  const handleClose = () => {
    setIsOpen(false)
    // Give time for the dialog to close before resetting the selected video
    setTimeout(() => setSelectedVideo(null), 300)
  }

  const getEmbedUrl = (project: VideoProject) => {
    if (!project) return ""

    switch (project.videoType) {
      case "youtube":
        // Convert youtube.com/watch?v=VIDEO_ID to youtube.com/embed/VIDEO_ID
        return project.videoUrl.replace(
          /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com|youtu\.be)\/(?:watch\?v=)?(.+)/g,
          "https://www.youtube.com/embed/$1?autoplay=1",
        )
      case "vimeo":
        // Convert vimeo.com/VIDEO_ID to player.vimeo.com/video/VIDEO_ID
        return project.videoUrl.replace(
          /(?:https?:\/\/)?(?:www\.)?vimeo\.com\/(.+)/g,
          "https://player.vimeo.com/video/$1?autoplay=1",
        )
      case "mp4":
        return project.videoUrl
      default:
        return project.videoUrl
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className={cn(
              "group relative overflow-hidden rounded-lg aspect-video bg-black/50 cursor-pointer",
              project.featured && "md:col-span-2",
            )}
            onClick={() => handleVideoClick(project)}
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
                  <span className="ml-3 text-sm text-white/80">Play Video</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-5xl w-[90vw] p-0 bg-black border-white/10">
          <DialogClose
            className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-2 text-white hover:bg-black/70"
            onClick={handleClose}
          >
            <X className="h-5 w-5" />
            <span className="sr-only">Close</span>
          </DialogClose>

          {selectedVideo && (
            <div className="flex flex-col">
              {selectedVideo.videoType === "mp4" ? (
                <video
                  controls
                  autoPlay
                  className="w-full aspect-video"
                  src={selectedVideo.videoUrl}
                  poster={selectedVideo.thumbnail}
                >
                  Your browser does not support the video tag.
                </video>
              ) : (
                <div className="w-full aspect-video">
                  <iframe
                    src={getEmbedUrl(selectedVideo)}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              )}

              <div className="p-6">
                <div className="text-xs font-medium text-green-400 mb-2 uppercase tracking-wider">
                  {selectedVideo.category} • {selectedVideo.year}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{selectedVideo.title}</h3>
                {selectedVideo.description && <p className="text-white/70 text-sm">{selectedVideo.description}</p>}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
