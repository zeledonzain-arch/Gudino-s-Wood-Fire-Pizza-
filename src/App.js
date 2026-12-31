import React from "react";
import "./style.css";

const instagram = "https://www.instagram.com/gudinos_wood_fire_pizza/";
const toppings = ["Pepperoni", "Jalapeño", "Ham", "Mushroom", "Bacon", "Pineapple", "Sausage", "Salami"];
const photos = [
  { src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=85&w=1200&auto=format&fit=crop", alt: "Freshly baked wood-fired pizza topped with basil" },
  { src: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?q=85&w=1200&auto=format&fit=crop", alt: "A whole pizza ready to share" },
  { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=85&w=1200&auto=format&fit=crop", alt: "Handcrafted pizza with fresh toppings" },
];

function InstagramLink({ children, className = "button" }) {
  return <a className={className} href={instagram} target="_blank" rel="noreferrer">{children}</a>;
}

export default function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Gudino's Wood Fired Pizza home"><span className="brand-mark" aria-hidden="true">G</span><span>GUDINO’S <small>WOOD FIRED PIZZA</small></span></a>
        <nav aria-label="Main navigation">
          <a href="#story">Our story</a><a href="#menu">Menu</a><a href="#order">Order ahead</a><a href="#gallery">Gallery</a><a href="#events">Catering</a>
          <InstagramLink className="nav-cta">Message us <span aria-hidden="true">↗</span></InstagramLink>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" role="img" aria-label="Wood-fired pizza with fresh toppings" />
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="eyebrow">SAN JOSE · BAY AREA</p>
            <h1>Good pizza.<br /><em>Real fire.</em><br />Good people.</h1>
            <p className="hero-intro">Handcrafted, wood-fired pizza made for neighborhood gatherings, celebrations, and the moments worth sharing.</p>
            <div className="hero-actions"><InstagramLink>Ask about catering <span aria-hidden="true">↗</span></InstagramLink><a className="text-link" href="#menu">Explore the menu <span aria-hidden="true">↓</span></a></div>
          </div>
          <div className="hero-stamp" aria-label="Made with fire and care"><span>MADE WITH</span><strong>♥</strong><span>FIRE & CARE</span></div>
        </section>

        <section className="intro section-wrap" id="story">
          <div className="section-kicker">A LITTLE ABOUT US <span>✳</span></div>
          <div className="intro-copy"><h2>From our oven<br />to your gathering.</h2><div><p>Gudino’s is a San Jose mobile pizza business bringing handcrafted pies and the warmth of a traditional wood-fired oven to local events and celebrations.</p><p>Planning a get-together? Send us a message on Instagram and tell us a little about your event.</p><InstagramLink className="inline-link">Let’s talk about your event <span aria-hidden="true">↗</span></InstagramLink></div></div>
        </section>

        <section className="menu-section" id="menu">
          <div className="menu-heading"><p className="eyebrow">SIMPLE, FRESH, MADE TO SHARE</p><h2>The menu</h2><p>Start with cheese, then make it yours.</p></div>
          <div className="menu-card"><div className="menu-card-top"><span>GUDINO’S</span><span className="menu-flame" aria-hidden="true">✳</span></div><div className="menu-main"><div><h3>Cheese pizza</h3><p>Classic, melty, and fresh from the oven.</p></div><strong>$15</strong></div><div className="menu-rule" /><p className="topping-label">ADD YOUR FAVORITES <span>+ $2 each</span></p><ul className="topping-list">{toppings.map((topping) => <li key={topping}>{topping}</li>)}</ul><p className="menu-note">Additional charge may apply for credit card payments.</p></div>
        </section>

        <section id="order" style={{ padding: "88px 24px", background: "var(--cream)", textAlign: "center" }}>
          <p className="section-kicker">PLAN AHEAD</p>
          <h2 style={{ font: "600 clamp(38px, 5vw, 58px)/1.1 var(--serif)", margin: "12px 0" }}>Order in advance.</h2>
          <p style={{ maxWidth: 480, margin: "0 auto 24px", color: "var(--muted)", fontSize: 14, lineHeight: 1.8 }}>Send your preferred date, time, pizza quantity, and toppings. We’ll reply on Instagram to discuss your request.</p>
          <InstagramLink>Start an order inquiry <span aria-hidden="true">↗</span></InstagramLink>
          <p style={{ margin: "16px 0 0", color: "var(--muted)", fontSize: 11 }}>Orders are requests until availability and details are confirmed.</p>
        </section>

        <section className="gallery section-wrap" id="gallery"><div className="gallery-heading"><div><p className="section-kicker">FRESH FROM THE OVEN</p><h2>A few good slices.</h2></div><InstagramLink className="inline-link">More on Instagram <span aria-hidden="true">↗</span></InstagramLink></div><div className="photo-grid">{photos.map((photo, index) => <figure className={`photo photo-${index + 1}`} key={photo.src}><img src={photo.src} alt={photo.alt} loading="lazy" /><figcaption>WOOD-FIRED · MADE TO SHARE</figcaption></figure>)}</div></section>

        <section className="catering" id="events"><div className="catering-art" role="img" aria-label="Pizza baked in a wood-fired oven" /><div className="catering-copy"><p className="eyebrow">BRING THE OVEN TO YOUR EVENT</p><h2>Your people.<br /><em>Our pizza.</em></h2><p>From community get-togethers to private celebrations, Gudino’s brings a little fire and a lot of flavor to the Bay Area.</p><InstagramLink>Ask about catering <span aria-hidden="true">↗</span></InstagramLink><p className="small-note">Share your date, guest count, and location in your message.</p></div></section>

        <section className="final-cta"><p className="section-kicker">LET’S MAKE IT A GOOD ONE</p><h2>Have an event<br />in mind?</h2><p>Send us a message on Instagram to ask about catering and availability.</p><InstagramLink>Message Gudino’s <span aria-hidden="true">↗</span></InstagramLink></section>
      </main>

      <footer className="footer"><a className="footer-brand" href="#home">GUDINO’S <span>WOOD FIRED PIZZA</span></a><p>Handcrafted with fire in San Jose, California.</p><InstagramLink className="footer-link">Instagram ↗</InstagramLink><small>© {new Date().getFullYear()} Gudino’s Wood Fired Pizza</small></footer>
    </div>
  );
}
