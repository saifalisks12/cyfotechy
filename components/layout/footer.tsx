import Link from 'next/link'
import { siteConfig } from '@/data/site'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-muted/30" role="contentinfo">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2.5 mb-5" aria-label="Cyfotechy Home">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">C</span>
              </div>
              <span className="font-semibold text-base tracking-tight">{siteConfig.name}</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
              AI-powered consulting, research, technology development, and strategic advisory
              services for forward-thinking organizations.
            </p>
          </div>

          {siteConfig.footerSections.map((section) => (
            <div key={section.title} className="lg:col-span-2">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">
                {section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/70 hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-foreground/70">
              <li>{siteConfig.contact.email}</li>
              <li>{siteConfig.contact.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>&copy; {year} {siteConfig.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
