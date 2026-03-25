import Image from "next/image"
import { Swords, TreePine, Puzzle, Users } from "lucide-react"

const features = [
  {
    icon: Swords,
    title: "Visceral Combat",
    description:
      "Face terrifying creatures with a deep melee and ranged combat system. Master weapon crafting and tactical positioning to survive.",
  },
  {
    icon: TreePine,
    title: "Open World Exploration",
    description:
      "Traverse a massive island with diverse biomes - from dense jungles and volcanic peaks to underwater caves and ancient temples.",
  },
  {
    icon: Puzzle,
    title: "Unravel the Mystery",
    description:
      "Piece together the island's dark history through environmental storytelling, cryptic journals, and chilling encounters.",
  },
  {
    icon: Users,
    title: "Co-op Survival",
    description:
      "Team up with friends to build shelters, share resources, and take on the island's deadliest challenges together.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="mb-3 text-xs font-medium tracking-[0.4em] uppercase text-primary">
              About the Game
            </p>
            <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-foreground text-balance">
              A World That Wants You Dead
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              The Reckoning: Lost Island is an open-world survival action game set on a
              mysterious island that exists outside of time. After a catastrophic shipwreck,
              you awaken on shores that should not exist, surrounded by creatures born from
              nightmare and ruins that defy explanation.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Every decision matters. Scavenge for resources, craft weapons and tools, build
              shelter against the elements, and uncover the truth behind the island's ancient
              curse. The deeper you venture, the more the island reveals - and the more it
              takes from you.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {["Survival", "Action", "Open World", "Crafting", "Horror", "Co-op"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border border-border bg-secondary px-3 py-1.5 text-xs font-medium tracking-wider uppercase text-secondary-foreground"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden border border-border">
              <Image
                src="/images/screenshot-3.jpg"
                alt="The Reckoning - Intense combat in a foggy swamp"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-lg border border-primary/30 bg-card p-4 shadow-2xl">
              <p className="font-serif text-2xl font-bold text-primary">2026</p>
              <p className="text-xs tracking-wider uppercase text-muted-foreground">
                Early Access
              </p>
            </div>
          </div>
        </div>

        <div className="mt-24 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-lg border border-border bg-card p-6 hover:border-primary/40 transition-colors duration-300"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-sm bg-primary/10 border border-primary/20 text-primary group-hover:bg-primary/20 transition-colors">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
