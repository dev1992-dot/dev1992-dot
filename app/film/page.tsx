import type { Metadata, Viewport } from "next"
import { CinematicPlayer } from "@/components/film/cinematic-player"

export const metadata: Metadata = {
  title: "PROJECT ETERNA - Lab Tape 04 | Found Footage",
  description:
    "A classified found footage tape from the Nexagen Biodefense Corporation. Project Eterna: where the line between life and death was rewritten.",
}

export const viewport: Viewport = {
  themeColor: "#000000",
}

export default function FilmPage() {
  return <CinematicPlayer />
}
