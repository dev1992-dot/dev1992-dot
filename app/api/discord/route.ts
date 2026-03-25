import { NextResponse } from "next/server"

const DISCORD_INVITE_CODE = "kbyGccFnZm"

export async function GET() {
  try {
    const res = await fetch(
      `https://discord.com/api/v9/invites/${DISCORD_INVITE_CODE}?with_counts=true&with_expiration=true`,
      {
        headers: {
          "Content-Type": "application/json",
        },
        next: { revalidate: 60 },
      }
    )

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch Discord data" },
        { status: res.status }
      )
    }

    const data = await res.json()

    return NextResponse.json({
      guildName: data.guild?.name ?? "The Reckoning | Lost Island",
      guildId: data.guild?.id ?? null,
      guildIcon: data.guild?.icon
        ? `https://cdn.discordapp.com/icons/${data.guild.id}/${data.guild.icon}.png?size=128`
        : null,
      guildBanner: data.guild?.banner
        ? `https://cdn.discordapp.com/banners/${data.guild.id}/${data.guild.banner}.png?size=480`
        : null,
      guildSplash: data.guild?.splash
        ? `https://cdn.discordapp.com/splashes/${data.guild.id}/${data.guild.splash}.png?size=480`
        : null,
      approximateMemberCount: data.approximate_member_count ?? 0,
      approximatePresenceCount: data.approximate_presence_count ?? 0,
      channelName: data.channel?.name ?? "general",
      inviteCode: DISCORD_INVITE_CODE,
    })
  } catch {
    return NextResponse.json(
      { error: "Failed to connect to Discord API" },
      { status: 500 }
    )
  }
}
