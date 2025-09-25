import RainingLetters from "@/components/RainingLetters"
import VideoGrid from "@/components/VideoGrid"
import VideoGridWithPlayback from "@/components/VideoGridWithPlayback"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Sample project data
const projects = [
  {
    id: "urban-dreams",
    title: "Urban Dreams",
    category: "Short Film",
    thumbnail: "/placeholder.svg?height=720&width=1280",
    year: 2023,
    featured: true,
  },
  {
    id: "neon-nights",
    title: "Neon Nights",
    category: "Music Video",
    thumbnail: "/placeholder.svg?height=720&width=1280",
    year: 2023,
  },
  {
    id: "silent-echo",
    title: "Silent Echo",
    category: "Documentary",
    thumbnail: "/placeholder.svg?height=720&width=1280",
    year: 2022,
  },
  {
    id: "beyond-horizon",
    title: "Beyond the Horizon",
    category: "Commercial",
    thumbnail: "/placeholder.svg?height=720&width=1280",
    year: 2022,
  },
  {
    id: "electric-pulse",
    title: "Electric Pulse",
    category: "Music Video",
    thumbnail: "/placeholder.svg?height=720&width=1280",
    year: 2021,
  },
  {
    id: "city-lights",
    title: "City Lights",
    category: "Short Film",
    thumbnail: "/placeholder.svg?height=720&width=1280",
    year: 2021,
  },
]

// Sample project data with video URLs
const projectsWithVideos = [
  {
    id: "urban-dreams",
    title: "Urban Dreams",
    category: "Short Film",
    thumbnail: "/placeholder.svg?height=720&width=1280",
    year: 2023,
    featured: true,
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    videoType: "youtube" as const,
    description:
      "A short film exploring the contrast between urban architecture and human emotion. Shot on location in New York City using a Sony FX6 with vintage anamorphic lenses.",
  },
  {
    id: "neon-nights",
    title: "Neon Nights",
    category: "Music Video",
    thumbnail: "/placeholder.svg?height=720&width=1280",
    year: 2023,
    videoUrl: "https://vimeo.com/215324304",
    videoType: "vimeo" as const,
    description:
      "Music video for electronic artist Neon Wave. Filmed over three nights in downtown Los Angeles with a focus on practical lighting effects and in-camera transitions.",
  },
  {
    id: "silent-echo",
    title: "Silent Echo",
    category: "Documentary",
    thumbnail: "/placeholder.svg?height=720&width=1280",
    year: 2022,
    videoUrl: "https://www.youtube.com/watch?v=C0DPdy98e4c",
    videoType: "youtube" as const,
    description:
      "An intimate documentary following the lives of three musicians who lost their hearing but continue to create music through vibration and visual composition.",
  },
  {
    id: "beyond-horizon",
    title: "Beyond the Horizon",
    category: "Commercial",
    thumbnail: "/placeholder.svg?height=720&width=1280",
    year: 2022,
    videoUrl: "https://vimeo.com/76979871",
    videoType: "vimeo" as const,
    description:
      "Commercial spot for Horizon Travel Agency. Shot in Iceland, Morocco, and Thailand to showcase the diversity of experiences available through their premium travel packages.",
  },
  {
    id: "electric-pulse",
    title: "Electric Pulse",
    category: "Music Video",
    thumbnail: "/placeholder.svg?height=720&width=1280",
    year: 2021,
    videoUrl: "https://www.youtube.com/watch?v=L_LUpnjgPso",
    videoType: "youtube" as const,
    description:
      "High-energy music video for rock band Electric Pulse. Features a combination of performance footage and narrative sequences shot with high-speed cameras.",
  },
  {
    id: "city-lights",
    title: "City Lights",
    category: "Short Film",
    thumbnail: "/placeholder.svg?height=720&width=1280",
    year: 2021,
    videoUrl: "https://vimeo.com/29950141",
    videoType: "vimeo" as const,
    description:
      "A visual poem about urban isolation and connection. Shot entirely at night using only available city lighting and minimal equipment.",
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Hero Banner with Raining Letters */}
      <div className="h-screen relative">
        <RainingLetters />
        <div className="absolute bottom-12 left-0 right-0 flex justify-center z-10 pointer-events-auto">
          <div className="animate-bounce">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white/70"
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section className="py-24 bg-gradient-to-b from-black to-zinc-900 relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Capturing Stories Through Motion</h2>
            <p className="text-lg text-white/70 leading-relaxed">
              I'm a filmmaker and videographer specializing in creating visually stunning narratives that captivate and
              inspire. With a keen eye for detail and a passion for storytelling, I bring visions to life through the
              lens.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-24 bg-zinc-900 relative z-10">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-3xl font-bold">Featured Work</h2>
            {/*<div className="hidden md:block">*/}
            {/*  <Button variant="link" className="text-green-400 hover:text-green-300">*/}
            {/*    View All Projects <ArrowRight className="ml-2 h-4 w-4" />*/}
            {/*  </Button>*/}
            {/*</div>*/}
          </div>

          <Tabs defaultValue="playback" className="mb-12">
            <TabsList className="bg-zinc-800/50 border border-white/10 mb-8">
              <TabsTrigger value="playback" className="data-[state=active]:bg-green-400 data-[state=active]:text-black">
                Video Playback
              </TabsTrigger>
            </TabsList>

            <TabsContent value="playback" className="mt-0">
              <div className="text-sm text-white/60 mb-6 italic">Click on any project to watch the video</div>
              <VideoGridWithPlayback projects={projectsWithVideos} />
            </TabsContent>

          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=1080&width=1920')] opacity-20 bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>

        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Create Something Amazing?</h2>
            <p className="text-lg text-white/70 mb-8">
              Let's collaborate on your next project and bring your vision to life.
            </p>
            <Link href="/contact" className="inline-block">
              <Button
                size="lg"
                className="bg-green-400 hover:bg-green-500 text-black font-medium px-8 py-6 text-lg relative z-30"
              >
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
