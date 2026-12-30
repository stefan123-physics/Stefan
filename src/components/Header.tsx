import React from 'react'
import Link from 'next/link'
import DarkModeToggle from './DarkModeToggle'

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/stefan-raimon-baudoin/', icon: 'fa-linkedin' },
  { label: 'X', href: 'https://x.com/stefan_physics', icon: 'fa-x-twitter' },
  { label: 'GitHub', href: 'https://github.com/stefan123-physics', icon: 'fa-github' },
  { label: 'YouTube', href: 'https://www.youtube.com/@Stefan-Physics', icon: 'fa-youtube' },
]

interface HeaderProps {
  title?: string;
}

export default function Header({ title }: HeaderProps) {
  return (
    <header id="header">
      <Link href="/" className="logo">
        <strong>{title ?? "Stefan"}</strong>{title && " by Stefan"}
      </Link>
      <ul className="icons">
        {SOCIAL_LINKS.map(({ label, href, icon }) => (
          <li key={label}>
            <a
              href={href}
              className={`icon brands ${icon}`}
              target="_blank"
              rel="noreferrer"
              aria-label={`Link to ${label}`}
            >
              <span className="label">{label}</span>
            </a>
          </li>
        ))}
        <DarkModeToggle />
      </ul>
    </header>
  )
}
