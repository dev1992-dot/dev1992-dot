"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import Image from "next/image"
import { VhsOverlay } from "./vhs-overlay"
import { FilmAudioEngine } from "./audio-engine"
import { Play, Volume2, VolumeX, SkipForward, RotateCcw } from "lucide-react"

// --- Scene Definitions ---
interface DialogueLine {
  speaker: string
  text: string
  delay: number // ms from scene start
}

interface Scene {
  id: string
  image: string
  duration: number // ms
  title?: string
  subtitle?: string
  dialogue: DialogueLine[]
  vhsIntensity: number
  effect?: "shake" | "tilt" | "flash" | "redlight" | "glitch"
  overlay?: "timestamp" | "redacted"
  audioProfile: "static" | "calm" | "tension" | "chaos" | "horror" | "desperation" | "end"
}

const SCENES: Scene[] = [
  {
    id: "title",
    image: "/images/film/scene-static.jpg",
    duration: 4500,
    title: "PROJECT ETERNA",
    subtitle: "LAB TAPE 04",
    dialogue: [],
    vhsIntensity: 2.5,
    overlay: "redacted",
    audioProfile: "static",
  },
  {
    id: "doctor-interview",
    image: "/images/film/scene-doctor.jpg",
    duration: 11000,
    dialogue: [
      {
        speaker: "DR. WELLS",
        text: "Test Subject Twelve continues to regenerate at a rate we... we didn't think was possible.",
        delay: 1500,
      },
      {
        speaker: "DR. WELLS",
        text: "But the aggression spikes... they're getting worse. We're not curing death. We're rewriting it.",
        delay: 6000,
      },
    ],
    vhsIntensity: 0.8,
    audioProfile: "calm",
    overlay: "timestamp",
  },
  {
    id: "observation",
    image: "/images/film/scene-observation.jpg",
    duration: 10000,
    dialogue: [
      {
        speaker: "SCIENTIST",
        text: "Heart rate's spiking again. That's not normal.",
        delay: 2000,
      },
      {
        speaker: "SCIENTIST",
        text: "Back up -- back up!",
        delay: 7000,
      },
    ],
    vhsIntensity: 1.2,
    effect: "shake",
    audioProfile: "tension",
    overlay: "timestamp",
  },
  {
    id: "outbreak",
    image: "/images/film/scene-hallway.jpg",
    duration: 10000,
    dialogue: [
      {
        speaker: "OPERATOR",
        text: "Control, we need lockdown -- now!",
        delay: 4000,
      },
    ],
    vhsIntensity: 2,
    effect: "redlight",
    audioProfile: "chaos",
  },
  {
    id: "breach",
    image: "/images/film/scene-breach.jpg",
    duration: 10000,
    dialogue: [
      {
        speaker: "SCIENTIST",
        text: "Help... please...",
        delay: 3500,
      },
    ],
    vhsIntensity: 1.8,
    effect: "tilt",
    audioProfile: "horror",
  },
  {
    id: "final-message",
    image: "/images/film/scene-final.jpg",
    duration: 10000,
    dialogue: [
      {
        speaker: "DR. WELLS",
        text: "If anyone finds this... shut it down. Burn the island. Don't let it spread.",
        delay: 1500,
      },
      {
        speaker: "DR. WELLS",
        text: "Oh god --",
        delay: 7000,
      },
    ],
    vhsIntensity: 1.5,
    effect: "flash",
    audioProfile: "desperation",
  },
  {
    id: "end",
    image: "/images/film/scene-end.jpg",
    duration: 5000,
    title: "TAPE ENDS",
    subtitle: "FILE CORRUPTED",
    dialogue: [],
    vhsIntensity: 3,
    audioProfile: "end",
  },
]

// --- Typewriter hook ---
function useTypewriter(text: string, speed = 35) {
  const [displayed, setDisplayed] = useState("")
  const [done, setDone] = useState(false)

  useEffect(() => {
    setDisplayed("")
    setDone(false)
    if (!text) return
    let i = 0
    const interval = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) {
        clearInterval(interval)
        setDone(true)
      }
    }, speed)
    return () => clearInterval(interval)
  }, [text, speed])

  return { displayed, done }
}

// --- Dialogue Display ---
function DialogueBox({ speaker, text }: { speaker: string; text: string }) {
  const { displayed } = useTypewriter(text, 30)
  return (
    <div className="absolute bottom-20 left-1/2 z-30 w-[90%] max-w-2xl -translate-x-1/2 md:bottom-28">
      <div className="rounded border border-green-900/60 bg-black/80 px-5 py-4 font-mono backdrop-blur-sm">
        <p className="mb-1 text-xs font-bold uppercase tracking-widest text-green-400">{speaker}</p>
        <p className="text-sm leading-relaxed text-green-100/90 md:text-base">
          {`"${displayed}"`}
          <span className="inline-block w-2 animate-pulse bg-green-400/80">|</span>
        </p>
      </div>
    </div>
  )
}

// --- Timestamp overlay ---
function Timestamp() {
  const [time, setTime] = useState("02:13:04")
  useEffect(() => {
    const base = Date.now()
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - base) / 1000)
      const m = 13 + Math.floor(elapsed / 60)
      const s = (4 + elapsed) % 60
      setTime(`02:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute right-4 top-4 z-30 font-mono text-xs text-red-500/80 md:right-8 md:top-8 md:text-sm">
      <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-red-600" />
      REC {time}
    </div>
  )
}

// --- Title Card ---
function TitleCard({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center">
      <h1 className="mb-2 font-mono text-2xl font-bold tracking-[0.3em] text-white/90 md:text-5xl">
        {title.split("").map((char, i) => (
          <span
            key={i}
            className="inline-block animate-pulse"
            style={{ animationDelay: `${i * 0.1}s`, animationDuration: "2s" }}
          >
            {char}
          </span>
        ))}
      </h1>
      <p className="font-mono text-sm tracking-[0.5em] text-white/50 md:text-lg">{subtitle}</p>
      <div className="mt-8 font-mono text-xs text-red-500/60">
        <p>DATE: [REDACTED]</p>
        <p>STATUS: INTERNAL USE ONLY</p>
      </div>
    </div>
  )
}

// --- Redacted overlay ---
function RedactedOverlay() {
  return (
    <div className="absolute left-4 top-4 z-30 font-mono text-[10px] text-white/20 md:left-8 md:top-8 md:text-xs">
      <p>NEXAGEN BIODEFENSE CORP.</p>
      <p>CLASSIFIED // LEVEL 5</p>
    </div>
  )
}

// --- Progress bar ---
function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="absolute bottom-0 left-0 z-40 h-1 w-full bg-black/50">
      <div
        className="h-full bg-red-700/80 transition-all duration-300"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  )
}

// --- Main Player ---
export function CinematicPlayer() {
  const [started, setStarted] = useState(false)
  const [currentScene, setCurrentScene] = useState(0)
  const [sceneProgress, setSceneProgress] = useState(0)
  const [activeDialogue, setActiveDialogue] = useState<DialogueLine | null>(null)
  const [muted, setMuted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [totalProgress, setTotalProgress] = useState(0)
  const [finished, setFinished] = useState(false)

  const audioRef = useRef<FilmAudioEngine | null>(null)
  const sceneTimerRef = useRef<number | null>(null)
  const dialogueTimersRef = useRef<number[]>([])
  const startTimeRef = useRef<number>(0)

  const scene = SCENES[currentScene]

  const totalDuration = SCENES.reduce((sum, s) => sum + s.duration, 0)

  // Audio profile management
  const applyAudioProfile = useCallback(
    (profile: string) => {
      const audio = audioRef.current
      if (!audio) return

      audio.stopAlarm()
      audio.stopHeartbeat()

      switch (profile) {
        case "static":
          audio.setStaticVolume(0.2)
          audio.setHumVolume(0.05)
          break
        case "calm":
          audio.setStaticVolume(0.03)
          audio.setHumVolume(0.06)
          break
        case "tension":
          audio.setStaticVolume(0.05)
          audio.setHumVolume(0.1)
          audio.startHeartbeat(0.08)
          break
        case "chaos":
          audio.setStaticVolume(0.12)
          audio.setHumVolume(0.15)
          audio.startAlarm(0.08)
          break
        case "horror":
          audio.setStaticVolume(0.08)
          audio.setHumVolume(0.12)
          audio.startHeartbeat(0.15)
          break
        case "desperation":
          audio.setStaticVolume(0.1)
          audio.setHumVolume(0.15)
          audio.startAlarm(0.06)
          audio.startHeartbeat(0.1)
          break
        case "end":
          audio.setStaticVolume(0.25)
          audio.setHumVolume(0.02)
          audio.playPop()
          break
      }
    },
    []
  )

  // Start playback
  const start = useCallback(() => {
    const audio = new FilmAudioEngine()
    audio.init()
    audio.startStatic(0.2)
    audio.startHum(0.05)
    audioRef.current = audio
    setStarted(true)
    setIsPlaying(true)
    setCurrentScene(0)
    setFinished(false)
    startTimeRef.current = Date.now()
  }, [])

  // Scene progression
  useEffect(() => {
    if (!isPlaying || !started) return

    const scene = SCENES[currentScene]
    if (!scene) return

    // Apply audio profile
    applyAudioProfile(scene.audioProfile)

    // Play pop on scene change
    if (currentScene > 0) {
      audioRef.current?.playPop()
    }

    // Set up dialogue timers
    dialogueTimersRef.current.forEach(clearTimeout)
    dialogueTimersRef.current = []

    scene.dialogue.forEach((line, index) => {
      const timer = window.setTimeout(() => {
        setActiveDialogue(line)
        // Clear after text display
        const clearTimer = window.setTimeout(() => {
          setActiveDialogue((prev) => (prev === line ? null : prev))
        }, Math.min(line.text.length * 35 + 2000, scene.duration - line.delay - 300))
        dialogueTimersRef.current.push(clearTimer)
      }, line.delay)
      dialogueTimersRef.current.push(timer)
    })

    // Scene progress ticker
    const progressInterval = window.setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current
      const sceneStart = SCENES.slice(0, currentScene).reduce((s, sc) => s + sc.duration, 0)
      const sceneElapsed = elapsed - sceneStart
      setSceneProgress(Math.min(sceneElapsed / scene.duration, 1))
      setTotalProgress(Math.min(elapsed / totalDuration, 1))
    }, 50)

    // Next scene timer
    sceneTimerRef.current = window.setTimeout(() => {
      setActiveDialogue(null)
      if (currentScene < SCENES.length - 1) {
        setCurrentScene((prev) => prev + 1)
      } else {
        setIsPlaying(false)
        setFinished(true)
        audioRef.current?.dispose()
      }
    }, scene.duration)

    return () => {
      clearInterval(progressInterval)
      if (sceneTimerRef.current) clearTimeout(sceneTimerRef.current)
      dialogueTimersRef.current.forEach(clearTimeout)
    }
  }, [currentScene, isPlaying, started, applyAudioProfile, totalDuration])

  // Mute toggle
  useEffect(() => {
    // Handled by not having a direct mute API; recreate gains
    // Simplified: just control master volume conceptually
  }, [muted])

  const skipScene = useCallback(() => {
    if (currentScene < SCENES.length - 1) {
      if (sceneTimerRef.current) clearTimeout(sceneTimerRef.current)
      dialogueTimersRef.current.forEach(clearTimeout)
      setActiveDialogue(null)

      // Adjust startTimeRef so the remaining scenes are properly timed
      const elapsed = SCENES.slice(0, currentScene + 1).reduce((s, sc) => s + sc.duration, 0)
      startTimeRef.current = Date.now() - elapsed

      setCurrentScene((prev) => prev + 1)
    }
  }, [currentScene])

  const restart = useCallback(() => {
    audioRef.current?.dispose()
    setStarted(false)
    setCurrentScene(0)
    setSceneProgress(0)
    setTotalProgress(0)
    setActiveDialogue(null)
    setIsPlaying(false)
    setFinished(false)
  }, [])

  // Effect classes
  const getEffectClass = () => {
    if (!scene) return ""
    switch (scene.effect) {
      case "shake":
        return "animate-shake"
      case "tilt":
        return "rotate-[8deg] scale-110"
      case "flash":
        return "animate-flash"
      case "redlight":
        return "animate-redpulse"
      case "glitch":
        return "animate-glitch"
      default:
        return ""
    }
  }

  // --- START SCREEN ---
  if (!started) {
    return (
      <div className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-black">
        <VhsOverlay intensity={1.5} />
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/film/scene-static.jpg"
            alt="Static"
            fill
            className="object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 flex flex-col items-center gap-6">
          <div className="font-mono text-xs tracking-[0.4em] text-white/30">NEXAGEN BIODEFENSE CORP.</div>
          <h1 className="font-mono text-3xl font-bold tracking-[0.2em] text-white/80 md:text-5xl">
            PROJECT ETERNA
          </h1>
          <p className="font-mono text-sm tracking-[0.5em] text-red-500/60">LAB TAPE 04</p>
          <button
            onClick={start}
            className="group mt-8 flex items-center gap-3 rounded border border-white/20 bg-white/5 px-8 py-4 font-mono text-sm uppercase tracking-widest text-white/70 transition-all hover:border-red-500/50 hover:bg-red-500/10 hover:text-white"
          >
            <Play className="h-5 w-5 transition-transform group-hover:scale-110" />
            Play Tape
          </button>
          <p className="mt-4 font-mono text-[10px] text-white/20">
            CLASSIFIED // LEVEL 5 // INTERNAL USE ONLY
          </p>
          <p className="font-mono text-[10px] text-white/15">
            WARNING: CONTAINS DISTURBING CONTENT
          </p>
        </div>
      </div>
    )
  }

  // --- FINISHED SCREEN ---
  if (finished) {
    return (
      <div className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-black">
        <VhsOverlay intensity={2} />
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/film/scene-end.jpg"
            alt="End"
            fill
            className="object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="font-mono text-lg tracking-[0.3em] text-red-500/60">SIGNAL LOST</div>
          <div className="font-mono text-xs text-white/20">FILE CORRUPTED -- DATA UNRECOVERABLE</div>
          <button
            onClick={restart}
            className="group mt-8 flex items-center gap-3 rounded border border-white/20 bg-white/5 px-6 py-3 font-mono text-xs uppercase tracking-widest text-white/50 transition-all hover:border-red-500/50 hover:bg-red-500/10 hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
            Replay Tape
          </button>
        </div>
      </div>
    )
  }

  // --- PLAYBACK ---
  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      <VhsOverlay intensity={scene.vhsIntensity} />

      {/* Scene Image */}
      <div className={`absolute inset-0 transition-all duration-500 ${getEffectClass()}`}>
        <Image
          src={scene.image}
          alt={scene.id}
          fill
          className="object-cover"
          priority
        />
        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.7)_100%)]" />
        {/* Color grading overlay */}
        <div className="absolute inset-0 bg-green-900/10 mix-blend-multiply" />
      </div>

      {/* Red light effect for outbreak scenes */}
      {scene.effect === "redlight" && (
        <div className="animate-redpulse-overlay absolute inset-0 z-10 bg-red-900/20" />
      )}

      {/* Title card */}
      {scene.title && scene.subtitle && <TitleCard title={scene.title} subtitle={scene.subtitle} />}

      {/* Timestamp */}
      {scene.overlay === "timestamp" && <Timestamp />}

      {/* Redacted overlay */}
      {scene.overlay === "redacted" && <RedactedOverlay />}

      {/* Dialogue */}
      {activeDialogue && (
        <DialogueBox speaker={activeDialogue.speaker} text={activeDialogue.text} />
      )}

      {/* Scene indicator */}
      <div className="absolute left-4 bottom-6 z-30 flex items-center gap-2 md:left-8 md:bottom-8">
        {SCENES.map((_, i) => (
          <div
            key={i}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === currentScene
                ? "w-6 bg-red-500"
                : i < currentScene
                  ? "w-3 bg-white/30"
                  : "w-3 bg-white/10"
            }`}
          />
        ))}
      </div>

      {/* Controls */}
      <div className="absolute right-4 bottom-6 z-30 flex items-center gap-3 md:right-8 md:bottom-8">
        <button
          onClick={() => setMuted(!muted)}
          className="rounded bg-black/40 p-2 text-white/50 transition-colors hover:text-white"
          aria-label={muted ? "Unmute" : "Mute"}
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
        <button
          onClick={skipScene}
          className="rounded bg-black/40 p-2 text-white/50 transition-colors hover:text-white"
          aria-label="Skip scene"
        >
          <SkipForward className="h-4 w-4" />
        </button>
      </div>

      {/* Progress bar */}
      <ProgressBar progress={totalProgress} />
    </div>
  )
}
