'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/data/site'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const closeOnEscape = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') setIsOpen(false)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', closeOnEscape)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = ''
    }
  }, [isOpen, closeOnEscape])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-background/85 backdrop-blur-xl border-b border-border/60 shadow-[0_1px_0_oklch(1_0_0_/_0.02)]'
          : 'bg-transparent'
      )}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="Cyfotechy Home">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:shadow-primary/30 transition-shadow">
              <span className="text-primary-foreground font-bold text-sm">C</span>
            </div>
            <span className="font-semibold text-base hidden sm:inline tracking-tight">{siteConfig.name}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {siteConfig.navigation.map((link) => {
              const hasChildren = 'children' in link && link.children
              return hasChildren ? (
                <div key={link.label} className="relative group">
                  <button
                    className="px-3.5 py-2 text-sm font-medium text-foreground/70 hover:text-foreground transition-colors rounded-md hover:bg-muted/50"
                    aria-haspopup="true"
                    aria-expanded="false"
                  >
                    {link.label}
                    <span className="ml-1 inline-block text-[10px] opacity-50">▾</span>
                  </button>
                  <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0">
                    <div className="bg-background/95 backdrop-blur-xl border border-border/60 rounded-xl p-1.5 min-w-[190px] shadow-2xl shadow-black/30">
                      {/* Dropdown header accent */}
                      <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-primary/60 via-secondary/60 to-transparent" />
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            'block px-3.5 py-2.5 text-sm rounded-lg transition-colors',
                            pathname === child.href
                              ? 'text-primary bg-primary/8 font-medium'
                              : 'text-foreground/70 hover:text-foreground hover:bg-muted/50'
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={'href' in link ? link.href : link.label}
                  href={'href' in link ? link.href : '/'}
                  className={cn(
                    'px-3.5 py-2 text-sm font-medium rounded-md transition-colors',
                    'href' in link && pathname === link.href
                      ? 'text-primary bg-primary/5'
                      : 'text-foreground/70 hover:text-foreground hover:bg-muted/50'
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
            <Link href="/contact" className="ml-2">
              <Button size="sm">Get Started</Button>
            </Link>
          </nav>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-foreground hover:bg-muted/60 transition-colors"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background border-t border-border" role="navigation" aria-label="Mobile navigation">
          <div className="max-w-7xl mx-auto px-5 py-5 space-y-1">
            {siteConfig.navigation.map((link) => {
              const hasChildren = 'children' in link && link.children
              return hasChildren ? (
                <div key={link.label} className="space-y-1">
                  <p className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                    {link.label}
                  </p>
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={cn(
                        'block px-3 py-2.5 text-sm rounded-md transition-colors',
                        pathname === child.href
                          ? 'text-primary bg-primary/5 font-medium'
                          : 'text-foreground/70 hover:text-foreground hover:bg-muted/50'
                      )}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={'href' in link ? link.href : link.label}
                  href={'href' in link ? link.href : '/'}
                  className={cn(
                    'block px-3 py-2.5 text-sm font-medium rounded-md transition-colors',
                    'href' in link && pathname === link.href
                      ? 'text-primary bg-primary/5'
                      : 'text-foreground/70 hover:text-foreground hover:bg-muted/50'
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
            <div className="pt-3">
              <Link href="/contact">
                <Button className="w-full">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
