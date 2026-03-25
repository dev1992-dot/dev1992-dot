import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-primary/10 border border-primary/30">
                <span className="font-serif text-sm font-bold text-primary">R</span>
              </div>
              <div>
                <p className="font-serif text-sm font-bold tracking-widest text-foreground uppercase">
                  The Reckoning
                </p>
                <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                  Lost Island
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              An open-world survival action game set on a mysterious island that exists outside of time.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-medium tracking-[0.3em] uppercase text-primary mb-4">
              Navigation
            </h4>
            <ul className="flex flex-col gap-2">
              {[
                { label: "Home", href: "#hero" },
                { label: "Trailer", href: "#trailer" },
                { label: "Gallery", href: "#gallery" },
                { label: "About", href: "#about" },
                { label: "Specs", href: "#specs" },
                { label: "Community", href: "#community" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium tracking-[0.3em] uppercase text-primary mb-4">
              Community
            </h4>
            <ul className="flex flex-col gap-2">
              {[
                { label: "Discord", href: "https://discord.gg/kbyGccFnZm" },
                { label: "Steam", href: "https://store.steampowered.com" },
                { label: "Twitter / X", href: "https://twitter.com" },
                { label: "YouTube", href: "https://youtube.com" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium tracking-[0.3em] uppercase text-primary mb-4">
              Legal
            </h4>
            <ul className="flex flex-col gap-2">
              {[
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "EULA", href: "#" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} The Reckoning: Lost Island. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Available on Windows, macOS, and Linux via Steam
          </p>
        </div>
      </div>
    </footer>
  )
}
