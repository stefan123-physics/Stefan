import React from 'react'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer>
      <p className="copyright">
        <Link href="/" aria-label="Link to Stefan Homepage">
          © {new Date().getFullYear()} Stefan
        </Link>
        . All rights reserved. Demo Images: <a href="https://unsplash.com">Unsplash</a>, <a href="https://www.pexels.com">Pexels</a>. Design: <a href="https://html5up.net">HTML5 UP</a>.
      </p>
    </footer>
  )
}
