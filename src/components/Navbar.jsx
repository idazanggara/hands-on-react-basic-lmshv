import React from 'react'

const Navbar = () => {
  return (
    <>
      <header class="navbar">
        <div class="container navbar__inner">
          <a class="brand" href="#">
            <span class="brand__logo" aria-hidden="true">◇</span>
            <span class="brand__text">Idaz</span>
          </a>

          <nav class="nav" aria-label="Primary">
            <a class="nav__link" href="#features">Features</a>
            <a class="nav__link" href="#testimonials">Testimonials</a>
            <a class="nav__link" href="#pricing">Pricing</a>
            <a class="nav__link" href="#faq">FAQ</a>
          </nav>

          <div class="navbar__actions">
            <a class="btn btn--ghost" href="#pricing">Sign in</a>
            <a class="btn btn--primary" href="#pricing">Get started</a>
          </div>
        </div>
      </header>
    </>
  )
}

export default Navbar

