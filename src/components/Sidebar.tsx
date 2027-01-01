'use client';
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTheme } from '../contexts/ThemeContext'

import SidebarProjects from './SidebarProjects'

export default function Sidebar() {
  const { resolvedTheme } = useTheme()
  const [openDropdowns, setOpenDropdowns] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Loaded inside the effect so jQuery only runs in the browser, never during SSR.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const $ = require('jquery');
    const $sidebar = $('#sidebar');
    
    if ($sidebar.find('.toggle').length === 0) {
      $('<a href="#sidebar" class="toggle">Toggle</a>')
        .appendTo($sidebar)
        .on('click', function(event: { preventDefault(): void; stopPropagation(): void }) {
          event.preventDefault();
          event.stopPropagation();
          $sidebar.toggleClass('inactive');
        });
    }
  }, []);




  const handleSidebarClick = (event: React.MouseEvent) => {
    event.stopPropagation();
  };

  const closeSidebar = () => {
    document.getElementById('sidebar')?.classList.add('inactive');
  };

  const handleDropdownToggle = (dropdownName: string) => {
    setOpenDropdowns((prev: Set<string>) => {
      const newSet = new Set(prev);
      if (newSet.has(dropdownName)) {
        newSet.delete(dropdownName);
      } else {
        newSet.add(dropdownName);
      }
      return newSet;
    });
  };









  return (
    <>
    <div
      id="sidebar" 
      className="inactive"
      onClick={handleSidebarClick}
    >
      <div className="inner">
        <nav id="menu">
          <header className="major">
            <h2>Menu</h2>
          </header>
          <ul>
            <li><Link href="/">Homepage</Link></li>
            <li><Link href="/about">About me</Link></li>
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/models">3D Models</Link></li>
            <li><Link href="/certificates">Certificates</Link></li>
            <li>
              <span
                className={`opener ${openDropdowns.has('links') ? 'active' : ''}`}
                onClick={() => handleDropdownToggle('links')}
                style={{ cursor: 'pointer' }}
              >
                Open a site
              </span>
              <ul>
                <li><a href="https://amsterdammetro.nl/" target="_blank" rel="noopener noreferrer">Amsterdam Metro Live</a></li>
                <li><a href="https://play.google.com/store/apps/details?id=com.raimonvibe.wonders" target="_blank" rel="noopener noreferrer">Wonders and Hope</a></li>
                <li><a href="https://play.google.com/store/apps/details?id=com.raimonvibe.beautiful_words" target="_blank" rel="noopener noreferrer">Gloss: Beautiful Words</a></li>
                <li><a href="https://play.google.com/store/apps/details?id=com.raimonvibe.animalguesses2" target="_blank" rel="noopener noreferrer">Animal Guesses</a></li>
                <li><a href="https://play.google.com/store/apps/details?id=com.raimonvibe.musicguesses" target="_blank" rel="noopener noreferrer">Music Guesses</a></li>
                <li><a href="https://periodic-table-eight-swart.vercel.app/" target="_blank" rel="noopener noreferrer">The Periodic Table</a></li>
                <li><a href="https://prayer-chat.com/" target="_blank" rel="noopener noreferrer">Prayer-Chat</a></li>
                <li><a href="https://opencosmology.eu/" target="_blank" rel="noopener noreferrer">Open Cosmology</a></li>
                <li><a href="https://bible-old-and-new-testament.vercel.app/" target="_blank" rel="noopener noreferrer">Holy Bible Reader</a></li>
              </ul>
            </li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/legalnotice">Legal notice</Link></li>
            <li><Link href="/privacynotice">Privacy notice</Link></li>
            <li><Link href="/apps/privacy">App privacy policies</Link></li>
          </ul>
        </nav>

        <SidebarProjects />
      </div>
    </div>
    {/* Covers the page while the menu lies over it, so a tap beside the menu closes it */}
    <div className="sidebar-backdrop" onClick={closeSidebar} aria-hidden="true" />
    </>
  )
}
