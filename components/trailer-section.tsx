"use client"

import { useState, useRef } from "react"
import { Play, Volume2, VolumeX, Maximize2 } from "lucide-react"

export function TrailerSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  const handlePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen()
      } else {
        videoRef.current.requestFullscreen()
      }
    }
  }

  return (
    <section id="trailer" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-medium tracking-[0.4em] uppercase text-primary">
            Gameplay Preview
          </p>
          <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-foreground text-balance">
            Witness the Reckoning
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-muted-foreground leading-relaxed">
            Explore treacherous landscapes, battle otherworldly creatures, and uncover the secrets that lie buried within the island.
          </p>
        </div>

        <div className="relative group rounded-lg overflow-hidden border border-border bg-card">
          <div className="relative aspect-video bg-secondary">
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              poster="/images/hero-bg.jpg"
              muted={isMuted}
              loop
              playsInline
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            >
              <source src="" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-background/40 backdrop-blur-sm">
                <button
                  onClick={handlePlay}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/90 text-primary-foreground hover:bg-primary transition-all hover:scale-110 animate-pulse-glow"
                  aria-label="Play gameplay trailer"
                >
                  <Play className="h-8 w-8 ml-1" fill="currentColor" />
                </button>
              </div>
            )}

            <div className={`absolute bottom-0 left-0 right-0 flex items-center justify-between p-4 bg-gradient-to-t from-background/80 to-transparent transition-opacity duration-300 ${isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"}`}>
              <button
                onClick={handlePlay}
                className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                aria-label={isPlaying ? "Pause video" : "Play video"}
              >
                {isPlaying ? (
                  <PauseIcon className="h-5 w-5" />
                ) : (
                  <Play className="h-5 w-5" fill="currentColor" />
                )}
                <span className="hidden sm:inline">{isPlaying ? "Pause" : "Play Trailer"}</span>
              </button>

              <div className="flex items-center gap-3">
                <button
                  onClick={toggleMute}
                  className="p-1.5 text-foreground hover:text-primary transition-colors"
                  aria-label={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </button>
                <button
                  onClick={toggleFullscreen}
                  className="p-1.5 text-foreground hover:text-primary transition-colors"
                  aria-label="Toggle fullscreen"
                >
                  <Maximize2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-border flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Official Gameplay Trailer - The Reckoning: Lost Island
            </p>
            <span className="text-xs tracking-wider uppercase text-primary font-medium">
              Pre-Alpha Footage
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

function PauseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  )
}
