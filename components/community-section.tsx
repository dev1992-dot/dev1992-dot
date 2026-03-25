"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ExternalLink, MessageCircle, Hash, Users, Wifi, WifiOff } from "lucide-react"

interface DiscordData {
  guildName: string
  guildId: string | null
  guildIcon: string | null
  guildBanner: string | null
  guildSplash: string | null
  approximateMemberCount: number
  approximatePresenceCount: number
  channelName: string
  inviteCode: string
}

const INVITE_URL = "https://discord.gg/kbyGccFnZm"

function formatCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, "")}K`
  }
  return count.toString()
}

export function CommunitySection() {
  const [discord, setDiscord] = useState<DiscordData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const fetchDiscordData = async () => {
    try {
      const res = await fetch("/api/discord")
      if (!res.ok) throw new Error("Failed to fetch")
      const data = await res.json()
      setDiscord(data)
      setError(false)
      setLastUpdated(new Date())
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDiscordData()
    const interval = setInterval(fetchDiscordData, 60000)
    return () => clearInterval(interval)
  }, [])

  const memberCount = discord?.approximateMemberCount ?? 0
  const onlineCount = discord?.approximatePresenceCount ?? 0
  const onlinePercentage = memberCount > 0 ? Math.round((onlineCount / memberCount) * 100) : 0

  return (
    <section id="community" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-16">
          <p className="mb-3 text-xs font-medium tracking-[0.4em] uppercase text-primary">
            Community
          </p>
          <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-foreground text-balance">
            Join the Survivors
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-muted-foreground leading-relaxed">
            Connect with fellow players, share strategies, report bugs, and stay up to date on development progress.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Left: Discord embed + live widget */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            {/* Server Header Card */}
            <div className="rounded-lg border border-border bg-card overflow-hidden">
              <div className="relative h-28 sm:h-36 overflow-hidden">
                {discord?.guildBanner || discord?.guildSplash ? (
                  <Image
                    src={discord.guildBanner || discord.guildSplash || ""}
                    alt="Server banner"
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-r from-[#5865F2] to-[#4752C4]" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
              </div>

              <div className="relative px-5 pb-5 -mt-8">
                <div className="flex items-end gap-4 mb-4">
                  <div className="relative flex-shrink-0">
                    {discord?.guildIcon ? (
                      <Image
                        src={discord.guildIcon}
                        alt={discord.guildName}
                        width={64}
                        height={64}
                        className="rounded-xl border-4 border-card"
                      />
                    ) : (
                      <div className="flex h-16 w-16 items-center justify-center rounded-xl border-4 border-card bg-[#5865F2]">
                        <DiscordIcon className="h-8 w-8 text-foreground" />
                      </div>
                    )}
                    <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-card">
                      <span className={`h-3 w-3 rounded-full ${!error && onlineCount > 0 ? "bg-green-500" : "bg-muted-foreground"}`} />
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-lg font-bold text-foreground truncate">
                      {discord?.guildName ?? "Loading..."}
                    </h3>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      {!error ? (
                        <>
                          <Wifi className="h-3 w-3 text-green-500" />
                          <span>Live</span>
                        </>
                      ) : (
                        <>
                          <WifiOff className="h-3 w-3" />
                          <span>Offline</span>
                        </>
                      )}
                      {lastUpdated && (
                        <>
                          <span className="mx-1">-</span>
                          <span>
                            Updated {lastUpdated.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  <Link
                    href={INVITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 flex items-center gap-1.5 rounded-md bg-[#5865F2] px-4 py-2 text-xs font-bold tracking-wider uppercase text-foreground hover:bg-[#4752C4] transition-colors"
                  >
                    Join Server
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                </div>

                {/* Live Stats Bar */}
                <div className="grid grid-cols-3 gap-3">
                  <LiveStatCard
                    label="Total Members"
                    value={formatCount(memberCount)}
                    loading={loading}
                    icon={<Users className="h-4 w-4 text-[#5865F2]" />}
                  />
                  <LiveStatCard
                    label="Online Now"
                    value={formatCount(onlineCount)}
                    loading={loading}
                    icon={
                      <span className="relative flex h-4 w-4 items-center justify-center">
                        <span className="absolute inline-flex h-3 w-3 animate-ping rounded-full bg-green-400 opacity-40" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
                      </span>
                    }
                  />
                  <LiveStatCard
                    label="Activity"
                    value={`${onlinePercentage}%`}
                    loading={loading}
                    icon={<ActivityBarIcon percentage={onlinePercentage} />}
                  />
                </div>
              </div>
            </div>

            {/* Discord Widget iframe */}
            <div className="rounded-lg border border-border bg-card overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-secondary/40">
                <DiscordIcon className="h-4 w-4 text-[#5865F2]" />
                <span className="text-xs font-medium tracking-wider uppercase text-muted-foreground">Live Chat</span>
              </div>
              {discord?.guildId ? (
                <iframe
                  src={`https://discord.com/widget?id=${discord.guildId}&theme=dark`}
                  width="100%"
                  height="400"
                  sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
                  title="Discord community chat widget"
                  className="border-0"
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-[400px] bg-secondary/30">
                  <DiscordIcon className="h-10 w-10 text-[#5865F2] mb-3" />
                  {loading ? (
                    <p className="text-sm text-muted-foreground">Loading live chat...</p>
                  ) : (
                    <>
                      <p className="text-sm font-medium text-foreground mb-1">Live Chat Widget</p>
                      <p className="text-xs text-muted-foreground text-center max-w-xs mb-4">
                        {error
                          ? "Unable to connect right now. Join us directly on Discord."
                          : "Enable the Server Widget in your Discord Server Settings to display live chat here."}
                      </p>
                      <Link
                        href={INVITE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-md bg-[#5865F2] px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-foreground hover:bg-[#4752C4] transition-colors"
                      >
                        <DiscordIcon className="h-4 w-4" />
                        Open Discord
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: Channels + Stats */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Live Member Tracker */}
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#5865F2]/10">
                    <DiscordIcon className="h-4 w-4 text-[#5865F2]" />
                  </div>
                  <h3 className="font-serif text-base font-semibold text-foreground">
                    Live Tracker
                  </h3>
                </div>
                {!error && !loading && (
                  <span className="flex items-center gap-1.5 text-[10px] font-medium tracking-wider uppercase text-green-500">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                    </span>
                    Live
                  </span>
                )}
              </div>

              {/* Members circular gauge */}
              <div className="flex items-center justify-center mb-6">
                <div className="relative">
                  <svg className="h-36 w-36 -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      className="text-secondary"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${(onlinePercentage / 100) * 327} 327`}
                      className="text-green-500 transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    {loading ? (
                      <div className="h-5 w-12 bg-secondary animate-pulse rounded" />
                    ) : (
                      <>
                        <span className="text-2xl font-bold text-foreground font-serif">
                          {formatCount(onlineCount)}
                        </span>
                        <span className="text-[10px] tracking-wider uppercase text-green-500 font-medium">
                          Online
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Stats breakdown */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between rounded-md bg-secondary/60 px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                    <span className="text-sm text-foreground">Online</span>
                  </div>
                  {loading ? (
                    <div className="h-4 w-10 bg-secondary animate-pulse rounded" />
                  ) : (
                    <span className="text-sm font-bold text-foreground font-serif">{formatCount(onlineCount)}</span>
                  )}
                </div>
                <div className="flex items-center justify-between rounded-md bg-secondary/60 px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground" />
                    <span className="text-sm text-foreground">Offline</span>
                  </div>
                  {loading ? (
                    <div className="h-4 w-10 bg-secondary animate-pulse rounded" />
                  ) : (
                    <span className="text-sm font-bold text-foreground font-serif">{formatCount(Math.max(0, memberCount - onlineCount))}</span>
                  )}
                </div>
                <div className="flex items-center justify-between rounded-md bg-secondary/60 px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <Users className="h-3.5 w-3.5 text-[#5865F2]" />
                    <span className="text-sm text-foreground">Total Members</span>
                  </div>
                  {loading ? (
                    <div className="h-4 w-10 bg-secondary animate-pulse rounded" />
                  ) : (
                    <span className="text-sm font-bold text-foreground font-serif">{formatCount(memberCount)}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Channels */}
            <div className="rounded-lg border border-border bg-card p-6 flex-1">
              <h3 className="font-serif text-base font-semibold text-foreground mb-4">
                Community Channels
              </h3>
              <div className="flex flex-col gap-2.5">
                {[
                  { icon: Hash, name: "general-chat", desc: "Hang out and chat" },
                  { icon: Hash, name: "gameplay-tips", desc: "Share strategies and guides" },
                  { icon: Hash, name: "bug-reports", desc: "Report issues and bugs" },
                  { icon: Hash, name: "screenshots", desc: "Share your best moments" },
                  { icon: Hash, name: "suggestions", desc: "Feature requests and ideas" },
                  { icon: MessageCircle, name: "voice-chat", desc: "Squad up for co-op" },
                ].map((channel) => (
                  <div
                    key={channel.name}
                    className="flex items-center gap-3 rounded-md p-2.5 hover:bg-secondary transition-colors"
                  >
                    <channel.icon className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{channel.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{channel.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function LiveStatCard({
  label,
  value,
  loading,
  icon,
}: {
  label: string
  value: string
  loading: boolean
  icon: React.ReactNode
}) {
  return (
    <div className="flex items-center gap-3 rounded-md bg-secondary/60 p-3">
      <div className="flex-shrink-0">{icon}</div>
      <div className="min-w-0">
        {loading ? (
          <div className="h-5 w-10 bg-secondary animate-pulse rounded mb-0.5" />
        ) : (
          <p className="text-base font-bold text-foreground font-serif leading-tight">{value}</p>
        )}
        <p className="text-[10px] tracking-wider uppercase text-muted-foreground truncate">{label}</p>
      </div>
    </div>
  )
}

function ActivityBarIcon({ percentage }: { percentage: number }) {
  return (
    <div className="flex h-4 w-4 items-end gap-px">
      {[0.3, 0.6, 1].map((h, i) => (
        <div
          key={i}
          className={`w-1 rounded-full transition-colors ${percentage > i * 33 ? "bg-primary" : "bg-muted-foreground/30"}`}
          style={{ height: `${h * 100}%` }}
        />
      ))}
    </div>
  )
}

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z" />
    </svg>
  )
}
