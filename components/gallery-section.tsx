"use client"

import { useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const screenshots = [
  { src: "/images/screenshot-1.jpg", alt: "Exploring ancient jungle ruins with a torch" },
  { src: "/images/screenshot-2.jpg", alt: "Crafting weapons at a beach campsite at night" },
  { src: "/images/screenshot-3.jpg", alt: "Intense combat against dark creatures in a foggy swamp" },
  { src: "/images/screenshot-4.jpg", alt: "Vast landscape vista from a cliff overlooking the island" },
  { src: "/images/screenshot-5.jpg", alt: "Exploring bioluminescent underground caves" },
  { src: "/images/screenshot-6.jpg", alt: "Building a fortified base on a hilltop" },
]

const duplicated = [...screenshots, ...screenshots]

export function GallerySection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  const openLightbox = (idx: number) => setLightboxIdx(idx)
  const closeLightbox = () => setLightboxIdx(null)
  const prevImage = () =>
    setLightboxIdx((prev) => (prev !== null ? (prev - 1 + screenshots.length) % screenshots.length : null))
  const nextImage = () =>
    setLightboxIdx((prev) => (prev !== null ? (prev + 1) % screenshots.length : null))

  return (
    <section id="gallery" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 mb-12">
        <div className="text-center">
          <p className="mb-3 text-xs font-medium tracking-[0.4em] uppercase text-primary">
            Screenshots
          </p>
          <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-foreground text-balance">
            Explore the Island
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-muted-foreground leading-relaxed">
            From dense jungles to underground temples, every corner hides danger and discovery.
          </p>
        </div>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="flex gap-4 animate-scroll-left" style={{ width: "max-content" }}>
          {duplicated.map((shot, i) => (
            <button
              key={`${shot.src}-${i}`}
              onClick={() => openLightbox(i % screenshots.length)}
              className="relative flex-shrink-0 w-80 sm:w-96 aspect-video rounded-lg overflow-hidden border border-border group cursor-pointer"
              aria-label={`View screenshot: ${shot.alt}`}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/30 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-xs text-foreground font-medium truncate">{shot.alt}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 lg:px-8 mt-12">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {screenshots.map((shot, i) => (
            <button
              key={shot.src}
              onClick={() => openLightbox(i)}
              className="relative aspect-video rounded-lg overflow-hidden border border-border group cursor-pointer"
              aria-label={`View screenshot: ${shot.alt}`}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors duration-300" />
            </button>
          ))}
        </div>
      </div>

      {lightboxIdx !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-xl">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-2 text-foreground hover:text-primary transition-colors z-10"
            aria-label="Close lightbox"
          >
            <X className="h-8 w-8" />
          </button>
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 text-foreground hover:text-primary transition-colors z-10"
            aria-label="Previous screenshot"
          >
            <ChevronLeft className="h-10 w-10" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-foreground hover:text-primary transition-colors z-10"
            aria-label="Next screenshot"
          >
            <ChevronRight className="h-10 w-10" />
          </button>
          <div className="relative w-full max-w-5xl mx-4 aspect-video">
            <Image
              src={screenshots[lightboxIdx].src}
              alt={screenshots[lightboxIdx].alt}
              fill
              className="object-contain rounded-lg"
              quality={95}
            />
          </div>
          <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-sm text-muted-foreground">
            {lightboxIdx + 1} / {screenshots.length} - {screenshots[lightboxIdx].alt}
          </p>
        </div>
      )}
    </section>
  )
}
