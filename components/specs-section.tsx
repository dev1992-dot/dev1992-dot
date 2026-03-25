import { Monitor, Cpu, MemoryStick, HardDrive, Gamepad2, Mouse, Keyboard } from "lucide-react"

const minimumSpecs = [
  { icon: Cpu, label: "Processor", value: "AMD Ryzen 5 2400U or equivalent" },
  { icon: GpuIcon, label: "Graphics", value: "AMD RX 560 (2GB) or equivalent" },
  { icon: MemoryStick, label: "Memory", value: "8 GB RAM" },
  { icon: HardDrive, label: "Storage", value: "25 GB available space" },
  { icon: Monitor, label: "Resolution", value: "1080p at Medium Settings" },
]

const recommendedSpecs = [
  { icon: Cpu, label: "Processor", value: "AMD Ryzen 5 5600X / Intel i5-12400" },
  { icon: GpuIcon, label: "Graphics", value: "NVIDIA RTX 3060 / AMD RX 6600 XT" },
  { icon: MemoryStick, label: "Memory", value: "16 GB RAM" },
  { icon: HardDrive, label: "Storage", value: "25 GB SSD" },
  { icon: Monitor, label: "Resolution", value: "1440p at High / Ultra Settings" },
]

export function SpecsSection() {
  return (
    <section id="specs" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-16">
          <p className="mb-3 text-xs font-medium tracking-[0.4em] uppercase text-primary">
            System Requirements
          </p>
          <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-foreground text-balance">
            Ready Your Machine
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-muted-foreground leading-relaxed">
            Make sure your setup can handle what the island throws at you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-16">
          <div className="rounded-lg border border-border bg-card p-6 lg:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-secondary border border-border">
                <Monitor className="h-4 w-4 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground">Minimum</h3>
                <p className="text-xs text-muted-foreground tracking-wider uppercase">Medium Settings at 1080p</p>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              {minimumSpecs.map((spec) => (
                <div key={spec.label} className="flex items-start gap-3">
                  <spec.icon className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                  <div>
                    <p className="text-xs font-medium tracking-wider uppercase text-muted-foreground">{spec.label}</p>
                    <p className="text-sm text-foreground">{spec.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-primary/30 bg-card p-6 lg:p-8 relative overflow-hidden">
            <div className="absolute top-4 right-4">
              <span className="rounded-sm bg-primary/10 border border-primary/30 px-2 py-1 text-[10px] font-bold tracking-wider uppercase text-primary">
                Recommended
              </span>
            </div>
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-primary/10 border border-primary/30">
                <Monitor className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground">Recommended</h3>
                <p className="text-xs text-muted-foreground tracking-wider uppercase">High / Ultra at 1440p</p>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              {recommendedSpecs.map((spec) => (
                <div key={spec.label} className="flex items-start gap-3">
                  <spec.icon className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                  <div>
                    <p className="text-xs font-medium tracking-wider uppercase text-muted-foreground">{spec.label}</p>
                    <p className="text-sm text-foreground">{spec.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-6 lg:p-8">
          <h3 className="font-serif text-lg font-semibold text-foreground mb-6">
            Platform & Input Support
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex flex-col gap-4">
              <h4 className="text-xs font-medium tracking-[0.3em] uppercase text-primary">
                Available Platforms
              </h4>
              <div className="flex flex-col gap-3">
                {[
                  { icon: WindowsIcon, name: "Windows 10/11" },
                  { icon: AppleIcon, name: "macOS (Apple Silicon & Intel)" },
                  { icon: LinuxIcon, name: "Linux (Ubuntu 20.04+)" },
                ].map((platform) => (
                  <div key={platform.name} className="flex items-center gap-3">
                    <platform.icon className="h-4 w-4 text-foreground flex-shrink-0" />
                    <span className="text-sm text-foreground">{platform.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-xs font-medium tracking-[0.3em] uppercase text-primary">
                Input Methods
              </h4>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <Keyboard className="h-4 w-4 text-primary" />
                    <Mouse className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <span className="text-sm text-foreground">Keyboard & Mouse</span>
                    <span className="ml-2 rounded-sm bg-primary/10 border border-primary/30 px-1.5 py-0.5 text-[10px] font-bold tracking-wider uppercase text-primary">
                      Recommended
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Gamepad2 className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <span className="text-sm text-foreground">Controller Supported</span>
                    <p className="text-xs text-muted-foreground">Xbox, PlayStation, and generic controllers</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-xs font-medium tracking-[0.3em] uppercase text-primary">
                Additional Info
              </h4>
              <div className="flex flex-col gap-2">
                <p className="text-sm text-foreground">DirectX 12 / Vulkan</p>
                <p className="text-sm text-foreground">Broadband Internet for Co-op</p>
                <p className="text-sm text-foreground">Steam Account Required</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function GpuIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <path d="M6 12h4" />
      <path d="M14 12h4" />
      <circle cx="8" cy="12" r="2" />
      <circle cx="16" cy="12" r="2" />
    </svg>
  )
}

function WindowsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" />
    </svg>
  )
}

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  )
}

function LinuxIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.368 1.884 1.43.868.074 1.75-.283 2.397-.963.408-.431.601-1.001.537-1.572-.09-.828-.729-1.454-1.387-1.952-.213-.163-.452-.297-.606-.463-.12-.134-.137-.27-.146-.399a16.7 16.7 0 01-.012-.533c-.014-.795.024-1.73-.396-2.397-.12-.195-.277-.25-.408-.406-.13-.162-.23-.199-.23-.199-.006-.003-.156-.202.132-.403.03-.021.06-.033.088-.065a3.5 3.5 0 00.39-.516c.4-.6.55-1.287.5-1.95-.054-.6-.27-1.2-.536-1.707-.026-.047-.056-.094-.087-.14.022-.435.004-.901-.046-1.381C19.503 4.27 18.135 0 12.504 0z" />
    </svg>
  )
}
