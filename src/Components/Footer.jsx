// Edit these to match the sections and links your site really has.
const links = [
  { label: "Home", href: "#explore" },
  { label: "Destinations", href: "#destinations" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0E2C21] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:px-8 md:grid-cols-[2fr_1fr_1fr] lg:px-12">
        {/* Brand */}
        <div className="max-w-sm">
          <a
            href="#explore"
            className="font-['Fraunces',Georgia,serif] text-2xl font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B7E4A0]"
          >
            Scenic<span className="text-[#B7E4A0]">.</span>
          </a>
          <p className="mt-4 text-sm leading-6 text-white/60">
            Trails, villages and viewpoints from the Himalaya, with honest notes
            on what each day is really like.
          </p>
        </div>

        {/* Navigation */}
        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold text-white">Explore</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-white/60 transition-colors hover:text-[#B7E4A0] focus-visible:text-[#B7E4A0] focus-visible:outline-none"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h2 className="text-sm font-semibold text-white">Get in touch</h2>
          <p className="mt-4 text-sm leading-6 text-white/60">
            Questions about a route or a trip?
          </p>
          <a
            href="mailto:hello@example.com"
            className="mt-2 inline-block text-sm text-[#B7E4A0] underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
          >
            ar@gmail.com
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-white/50 sm:flex-row sm:px-8 lg:px-12">
          <p>© {year} Scenic. All rights reserved.</p>
          <p>Photos from my own travels.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
