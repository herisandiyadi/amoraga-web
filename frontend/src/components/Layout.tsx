'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const ChatWidget = dynamic(() => import('./ChatWidget'), { ssr: false })

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/catalog', label: 'Catalog' },
  { href: '/jasa-cnc-laser', label: 'Jasa CNC & Laser' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-surface/95 backdrop-blur border-b border-border-light sticky top-0 z-40">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2"><img src="/logo-small.webp" alt="Amoraga Creative" width={160} height={146} className="h-10 w-auto" /><span className="font-display text-xl tracking-wide hidden sm:inline">Amoraga Creative</span></Link>
          <ul className="hidden md:flex gap-8">
            {navLinks.map(link => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition-colors whitespace-nowrap ${
                    pathname === link.href
                      ? 'text-olive border-b-2 border-olive pb-1'
                      : 'text-charcoal hover:text-olive'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setMenuOpen(open => !open)}
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
            className="md:hidden flex items-center justify-center w-11 h-11 -mr-2 text-charcoal hover:text-olive transition-colors"
          >
            {menuOpen ? (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </nav>
        {menuOpen && (
          <div className="md:hidden absolute inset-x-0 top-full bg-surface border-b border-border-light shadow-lg">
            <ul className="max-w-6xl mx-auto px-6 py-2">
              {navLinks.map(link => (
                <li key={link.href} className="border-b border-border-light last:border-b-0">
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block py-3.5 text-base font-medium transition-colors whitespace-nowrap ${
                      pathname === link.href
                        ? 'text-olive'
                        : 'text-charcoal hover:text-olive'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-taupe/20 border-t border-border-light py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-display text-lg mb-4">Amoraga Creative</h3>
              <p className="text-warm-gray text-sm">
                Premium mirror and glass products crafted with precision for homes and businesses.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-warm-gray">
                {navLinks.map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-olive">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Contact</h4>
              <p className="text-sm text-warm-gray">
                Questions about our products?<br />
                <Link href="/contact" className="text-olive hover:underline">Send us a message</Link>
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border-light text-center text-sm text-warm-gray">
            © {new Date().getFullYear()} Amoraga Creative All rights reserved.
          </div>
        </div>
      </footer>

      <ChatWidget />
    </div>
  )
}
